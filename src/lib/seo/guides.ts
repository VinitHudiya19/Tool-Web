export const GUIDE_PATH = "/blog";

export const GUIDES = [
  {
    slug: "regular-vs-step-up-sip",
    title: "Regular SIP vs Step-Up SIP on ₹5,000 a Month",
    description: "See how raising a monthly SIP by 10% a year changes the amount you contribute and the projected balance. Compare both plans using the same return assumption.",
    category: "Investment calculations",
    tool: { href: "/calculators/finance/sip-calculator", name: "SIP Calculator" },
    sections: [
      { heading: "What changes in the second year?", text: "With a regular SIP of ₹5,000 a month, you contribute ₹60,000 each year. A 10% annual step-up keeps the first twelve payments at ₹5,000 and increases the next twelve to ₹5,500. By the end of year two, you have contributed ₹1,26,000 with the step-up and ₹1,20,000 with the regular plan." },
      { heading: "Compare ten years under the same assumptions", text: "Enter ₹5,000 monthly, ten years, a 12% assumed annual return and a 10% step-up. Leave start-of-month contributions selected. The model applies 1% growth each month. The regular plan projects ₹11,61,695 on ₹6,00,000 contributed. The step-up plan projects ₹16,87,163 on about ₹9,56,245 contributed." },
      { heading: "Separate extra contributions from extra growth", text: "The projected balances differ by about ₹5.25 lakh. Roughly ₹3.56 lakh of that difference comes from putting in more money, leaving about ₹1.69 lakh of additional projected growth. To check the distinction yourself, set the return to 0%. Each ending balance then equals the amount you contributed." },
      { heading: "Read and save the comparison", text: "Read across the final row of the year-by-year table or download the CSV to compare earlier years. The model rounds displayed currency and assumes a constant return. Real fund values fluctuate. Taxes and fees can change the amount you receive, and returns are not guaranteed." },
    ],
  },
  {
    slug: "words-in-a-five-minute-speech",
    title: "How Many Words Fit in a Five-Minute Speech?",
    description: "At 130 words per minute, a five-minute speech fits about 650 words. Use a timed rehearsal to find your own pace and leave room for pauses.",
    category: "Writing and speaking",
    tool: { href: "/text-tools/word-counter", name: "Word Counter" },
    sections: [
      { heading: "Turn minutes into a word budget", text: "Multiply speaking time in minutes by your pace in words per minute. Five minutes at 110 words per minute gives 550 words. At 130 it gives 650, and at 150 it gives 750. If you reserve 30 seconds for a slide or demonstration, 4.5 minutes at 130 leaves 585 words." },
      { heading: "Measure your pace on the actual script", text: "Read a passage aloud with a timer. If 240 words take two minutes, your pace is 120 words per minute. Open Word Counter, enter 120 under Speaking time, and set a 600-word goal for a five-minute slot. Paste only the words you will say. Slide labels and stage directions can inflate the estimate." },
      { heading: "Check reading time separately", text: "A 500-word article takes about 2 minutes 6 seconds at the tool’s silent-reading estimate of 238 words per minute. Reading the same passage aloud at 130 takes about 3 minutes 51 seconds. Technical terms, quotations and pauses can change either timing." },
      { heading: "Use a rehearsal to decide what to cut", text: "If your 650-word speech takes five and a half minutes, your measured pace is about 118 words per minute. At that pace a five-minute slot holds about 590 words. Cutting roughly 60 words gives you a concrete revision target before your next rehearsal." },
    ],
  },
  {
    slug: "compress-application-photo-to-100kb",
    title: "How to Compress an Application Photo to 100 KB",
    description: "Fit a photo under a 100 KB upload limit while preserving the required file type, dimensions and facial detail. Check the downloaded file before submitting.",
    category: "Application photos",
    tool: { href: "/compress-image-to-100kb", name: "100 KB Image Compressor" },
    sections: [
      { heading: "Check all three limits", text: "Copy the portal’s file type, pixel dimensions and byte limit before editing. For example, a form asking for a 300 × 400 pixel JPEG under 100 KB can reject a 90 KB WebP or a JPEG with the wrong dimensions. The requirements vary by form." },
      { heading: "Start with a copy of the original", text: "Crop the copy to the required proportions first. Select JPEG when the portal asks for JPG, then use the 100 KB target. The compressor treats 100 KB as 100,000 bytes. It can reduce pixel dimensions as well as quality, so check both in the downloaded copy." },
      { heading: "If the upload still fails", text: "For a strict limit below 100 KB, try 99 KB to leave a margin. Confirm the file opens, check its exact byte count, and zoom in on eyes, edges and fine detail. If compression reduced the image below the minimum dimensions, return to the original and export at the prescribed dimensions with a lower JPEG quality." },
    ],
  },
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
      { heading: "Fit a résumé under a 500 KB limit", text: "For a text-based résumé, start with Lossless. If the limit is 500,000 bytes and the download is still larger, resize an oversized portrait in the source document and export the PDF again. Search the downloaded file for your surname, select a line of text and open a link. A smaller rasterized copy may look identical while losing those features." },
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
