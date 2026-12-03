export const GUIDE_PATH = "/blog";

export const GUIDES = [
  {
    slug: "pdf-compress-free",
    title: "How to Compress a PDF for an Upload Limit",
    description: "Choose PDF compression settings for scans and text documents. Check the final size, page count, and whether the output stays searchable.",
    category: "PDF workflow",
    tool: { href: "/pdf-tools/compress-pdf", name: "Compress PDF" },
    sections: [
      { heading: "Check the upload requirements first", text: "Write down the maximum size and required file type. If the recipient also requires searchable text or working links, try the Lossless setting first. Measure the downloaded file against the cap before submitting it." },
      { heading: "Use a different setting for scanned pages", text: "A scanned application can contain a large image on every page. Balanced redraws pages at a lower resolution to reduce that image data. Open the compressed copy and zoom in on small text, signatures, stamps, or QR codes. Switch to Strong only if the first result is still too large and stays readable." },
      { heading: "Keep text selectable when it matters", text: "Lossless leaves page content intact and typically saves less space. Balanced, Strong, and Maximum rebuild the pages as images, so text selection, form fields, and links are lost. In a Word document you still have, exporting directly with smaller embedded photos may be a better route than rasterizing the PDF." },
      { heading: "Verify the copy you will upload", text: "Compare the page count, page order, size, and legibility with your original. Open the exact download from your file manager before uploading it. If the portal allows separate documents, splitting an oversized PDF can help you meet a per-file cap without lowering the quality." },
    ],
  },
  {
    slug: "qr-code-generator-guide",
    title: "How to Make a QR Code for a Website or Wi-Fi",
    description: "Create and test a QR code for a URL, Wi-Fi, or a contact. Choose PNG or SVG and check that the result scans at its final display size.",
    category: "QR code workflow",
    tool: { href: "/developer-tools/qr-code-generator", name: "QR Code Generator" },
    sections: [
      { heading: "Choose what should open when someone scans", text: "Select Link for a website or menu and paste its full HTTPS address. Select WiFi for a guest network, then enter its exact name, security type, and password if required. Use Contact if you want phones to offer a contact card." },
      { heading: "Export for where the code will appear", text: "Download PNG for screens, presentations, or documents that only accept images. Download SVG for posters, table cards, and labels that may be resized before printing. Keep the blank border around the code and use dark squares on a light background." },
      { heading: "Test the final layout before sharing", text: "Scan the QR code from the final PDF or a printed proof at the expected distance. Check that the URL opens the exact page or that the test phone joins the correct guest network. A preview on your monitor cannot reproduce glare, small print, or poor lighting." },
      { heading: "Plan for destination changes", text: "A generated QR code stores the address you supplied. If a printed sign needs to last while the content changes, encode a stable page you control and update that page. Anyone who can scan a Wi-Fi QR code can read the encoded information, so share guest credentials only where appropriate." },
    ],
  },
];

export function guidePath(slug: string) {
  return `${GUIDE_PATH}/${slug}`;
}
