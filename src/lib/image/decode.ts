/**
 * Image decoding.
 *
 * Everything goes through `createImageBitmap` with `imageOrientation:
 * "from-image"` so a photo carrying an EXIF orientation flag — which is most
 * phone photos taken in portrait — is decoded the right way up rather than
 * sideways. An `<img>` fallback covers browsers that reject the option.
 */

export interface DecodedImage {
  /** Drawable source, already oriented correctly. */
  source: CanvasImageSource;
  width: number;
  height: number;
  /** Releases the underlying bitmap. Safe to call more than once. */
  release: () => void;
}

/** Decodes a file into a drawable bitmap with EXIF orientation applied. */
export async function decodeImage(file: Blob): Promise<DecodedImage> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });

      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        release: () => bitmap.close(),
      };
    } catch {
      // Falls through to the <img> path — some browsers reject the option,
      // and SVG cannot always be decoded to a bitmap directly.
    }
  }

  return decodeViaImageElement(file);
}

/**
 * Fallback decode through an `<img>` element.
 *
 * Browsers apply EXIF orientation to `<img>` by default, so the reported
 * dimensions are already the oriented ones.
 */
function decodeViaImageElement(file: Blob): Promise<DecodedImage> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      resolve({
        source: image,
        width: image.naturalWidth,
        height: image.naturalHeight,
        release: () => URL.revokeObjectURL(url),
      });
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That image could not be decoded. It may be corrupted or in an unsupported format."));
    };

    image.src = url;
  });
}

/**
 * Reads an SVG's intrinsic size.
 *
 * SVG has no pixel dimensions of its own, so the width/height attributes or the
 * viewBox decide how large it rasterises.
 */
export function readSvgSize(markup: string): { width: number; height: number } {
  const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
  const svg = parsed.documentElement;

  if (svg.localName !== "svg") throw new Error("Enter valid SVG markup.");

  const attrWidth = svgLengthInPixels(svg.getAttribute("width"));
  const attrHeight = svgLengthInPixels(svg.getAttribute("height"));
  if (attrWidth && attrHeight) {
    return { width: attrWidth, height: attrHeight };
  }

  const viewBox = svg.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (viewBox?.length === 4 && viewBox.every(Number.isFinite) && viewBox[2] > 0 && viewBox[3] > 0) {
    const ratio = viewBox[2] / viewBox[3];
    return {
      width: attrWidth ?? (attrHeight ? attrHeight * ratio : viewBox[2]),
      height: attrHeight ?? (attrWidth ? attrWidth / ratio : viewBox[3]),
    };
  }

  return { width: attrWidth ?? 512, height: attrHeight ?? 512 };
}

const SVG_UNIT_SCALE: Record<string, number> = {
  px: 1, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, q: 96 / 101.6, pt: 96 / 72, pc: 16,
};

function svgLengthInPixels(value: string | null): number | undefined {
  const match = value?.trim().match(/^([+\-]?(?:\d*\.\d+|\d+\.?)(?:e[+\-]?\d+)?)(px|in|cm|mm|q|pt|pc)?$/i);
  if (!match) return undefined;
  const pixels = Number(match[1]) * SVG_UNIT_SCALE[(match[2] ?? "px").toLowerCase()];
  return Number.isFinite(pixels) && pixels > 0 ? pixels : undefined;
}

/** Inline SVG pasted from HTML may omit the namespace required by an image. */
export function svgImageMarkup(markup: string): string {
  const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = parsed.documentElement;
  if (root.localName === "svg" && !root.namespaceURI) {
    root.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(root);
  }
  return markup;
}

/** Turns a decode failure into something a non-technical user can act on. */
export function describeImageError(error: unknown, fileName?: string): string {
  const message = error instanceof Error ? error.message : String(error ?? "");
  const subject = fileName ? `"${fileName}"` : "That image";

  if (/memory|allocation/i.test(message)) {
    return `${subject} is too large for this browser to process. Try a smaller image.`;
  }

  if (/decode|corrupt|unsupported/i.test(message)) {
    return `${subject} could not be read. It may be corrupted or in a format this browser cannot decode.`;
  }

  return message || `${subject} could not be processed.`;
}
