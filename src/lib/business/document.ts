import { DOCUMENT_COPY, type BusinessDocument, type DocumentKind, type LineItem, type Party } from "./types";

/** Storage key for the "your business" block, so it is typed once. */
const PROFILE_KEY = "microtool.business.profile";

export function emptyParty(): Party {
  return { name: "", address: "", email: "", phone: "" };
}

export function emptyItem(): LineItem {
  return { id: crypto.randomUUID(), description: "", quantity: "1", rate: "" };
}

function calendarDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Server previews can omit dates until the browser knows its local date. */
export function createDocument(kind: DocumentKind, localDate: Date | null = new Date()): BusinessDocument {
  const issueDate = localDate ? calendarDate(localDate) : "";
  const due = localDate ? new Date(localDate) : null;
  if (due) due.setDate(due.getDate() + 30);
  const prefix = DOCUMENT_COPY[kind].referencePrefix;

  return {
    kind,
    reference: issueDate ? `${prefix}-${issueDate.replace(/-/g, "")}-1` : "",
    issueDate,
    secondaryDate: due && kind !== "receipt" ? calendarDate(due) : "",
    currency: "USD",
    from: emptyParty(),
    to: emptyParty(),
    items: [emptyItem()],
    discountPercent: "",
    taxPercent: "",
    taxLabel: "Tax",
    notes: "",
    paymentMethod: "",
  };
}

/** Realistic content for the "load example" button. */
export function exampleDocument(kind: DocumentKind): BusinessDocument {
  const base = createDocument(kind);

  return {
    ...base,
    currency: "GBP",
    from: {
      name: "Meridian Design Studio",
      address: "27 Bridge Street\nManchester M3 3AB",
      email: "studio@example.com",
      phone: "+44 161 555 0142",
    },
    to: {
      name: "Northwind Retail Ltd",
      address: "4 Kingsway\nLondon WC2B 6AN",
      email: "accounts@example.com",
      phone: "",
    },
    items: [
      {
        id: crypto.randomUUID(),
        description: "Brand identity design — logo, colour system and type scale",
        quantity: "1",
        rate: "2400",
      },
      {
        id: crypto.randomUUID(),
        description: "Website design, 8 page templates",
        quantity: "8",
        rate: "320",
      },
      {
        id: crypto.randomUUID(),
        description: "Photography direction (half day)",
        quantity: "2",
        rate: "450",
      },
    ],
    discountPercent: "5",
    taxPercent: "20",
    taxLabel: "VAT",
    notes: DOCUMENT_COPY[kind].notesPlaceholder,
    paymentMethod: kind === "receipt" ? "Bank transfer" : "",
  };
}

/** The parts of a document worth remembering between visits. */
export interface BusinessProfile {
  from: Party;
  currency: string;
  taxPercent: string;
  taxLabel: string;
}

export function saveProfile(document: BusinessDocument): boolean {
  if (typeof window === "undefined") return false;

  try {
    const profile: BusinessProfile = {
      from: document.from,
      currency: document.currency,
      taxPercent: document.taxPercent,
      taxLabel: document.taxLabel,
    };
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    // Storage can be unavailable in private mode; saving is a convenience.
    return false;
  }
}

export function readProfile(): BusinessProfile | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<BusinessProfile>;
    if (!parsed.from || typeof parsed.from.name !== "string") return null;

    return {
      from: {
        name: parsed.from.name ?? "",
        address: parsed.from.address ?? "",
        email: parsed.from.email ?? "",
        phone: parsed.from.phone ?? "",
      },
      currency: parsed.currency ?? "USD",
      taxPercent: parsed.taxPercent ?? "",
      taxLabel: parsed.taxLabel ?? "Tax",
    };
  } catch {
    return null;
  }
}

export function clearProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // Best effort.
  }
}

/** Builds the download filename, falling back when no reference is set. */
export function documentFileName(document: BusinessDocument): string {
  const reference = document.reference.trim() || document.kind;
  const client = document.to.name.trim();

  const parts = [reference, client].filter(Boolean).join("-");
  return `${parts.replace(/[^\w\-]+/g, "-").replace(/-+/g, "-")}.pdf`;
}
