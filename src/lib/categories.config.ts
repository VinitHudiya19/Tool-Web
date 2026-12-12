export interface Subcategory {
  name: string;
  slug: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CategoryConfig {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  shortDesc: string;
  color: "teal" | "amber" | "purple" | "blue" | "coral" | "pink" | "green";
  iconName: string;
  subcategories: Subcategory[];
  aboutHtml: string;
  benefits: Benefit[];
  faqs: FAQ[];
}

export const CATEGORIES_CONFIG: Record<string, CategoryConfig> = {
  calculators: {
    slug: "calculators",
    name: "Calculators",
    title: "Free Online Calculators — Finance, Age, BMI & GPA",
    description: "Use free calculators for EMI, SIP, GST, age, BMI, calories, GPA, and CGPA. See formulas and examples for the figures you enter.",
    h1: "Free Online Calculators",
    shortDesc: "Estimate a loan payment, compare savings, calculate age, or check your grades. Choose a calculator by task, then check the formula and assumptions behind the result.",
    color: "teal",
    iconName: "Calculator",
    subcategories: [
      { name: "Finance", slug: "finance" },
      { name: "Health", slug: "health" },
      { name: "Education", slug: "education" },
      { name: "Math", slug: "math" },
      { name: "Date", slug: "date" },
    ],
    aboutHtml: `
      <p>Use the EMI calculator for a fixed monthly payment and the loan calculator to compare overpayments. The <a href="/calculators/finance/sip-calculator">mutual fund SIP calculator</a> compares fixed and increasing monthly deposits, while the SWP calculator models money coming out of a lump sum.</p>
      <p>Find your <a href="/calculators/age-calculator">age on an application cutoff date</a> or <a href="/calculators/education/gpa-calculator">calculate semester GPA by credit hours</a>. For a health screening estimate, the <a href="/calculators/health/bmi-calculator">adult BMI calculator</a> explains international categories and Asian action points.</p>
    `,
    benefits: [
      {
        title: "100% Free & Unlimited",
        description: "Calculate as many values as you need without encountering paywalls, credits, or registration requirements.",
      },
      {
        title: "Instant Processing",
        description: "Computations are executed instantly using your local browser engine, avoiding page refreshes or slow load times.",
      },
      {
        title: "Confidential & Local",
        description: "Your financial, education, and health data remains completely local to your device, ensuring maximum privacy.",
      },
    ],
    faqs: [
      {
        question: "Are these online calculators accurate?",
        answer: "Each calculator shows the formula or assumptions behind its result. Accuracy depends on the inputs and model, especially for investment projections and energy estimates.",
      },
      {
        question: "How do I filter calculators by category?",
        answer: "Use the category links for finance, health, and education, or search the full calculator list by name.",
      },
      {
        question: "Is my personal data saved when using the calculators?",
        answer: "Calculator inputs are processed locally in your browser. The privacy policy explains what QuickToolz collects when you visit the site.",
      },
      {
        question: "Can I use these calculators on my mobile phone?",
        answer: "Yes, all calculators are fully responsive and optimized for mobile screens, tablet viewports, and desktop monitors.",
      },
      {
        question: "How is a financial calculator different from a standard calculator?",
        answer: "Financial calculators have pre-programmed formulas for interest compounding, inflation adjustments, and loan amortization, saving you from doing complex multi-step algebra manually.",
      },
    ],
  },
  "seo-tools": {
    slug: "seo-tools",
    name: "SEO Tools",
    title: "Free SEO Tools — Schema, Meta Tags & XML Sitemaps",
    description: "Create JSON-LD and meta tags, preview search snippets and social cards, check canonical tags, and generate robots.txt or XML sitemaps.",
    h1: "SEO Tools",
    shortDesc: "Create JSON-LD and metadata, preview search snippets and social cards, or check how a public URL declares its canonical.",
    color: "amber",
    iconName: "Search",
    subcategories: [],
    aboutHtml: `
      <p>Before publishing, draft a <a href="/seo-tools/meta-title-generator">title tag</a> and <a href="/seo-tools/meta-description-generator">meta description</a>, then use the <a href="/seo-tools/schema-generator">schema generator</a> to describe the content with JSON-LD. Google can choose different wording for different searches.</p>
      <p>For a public page, check its declared canonical, add the preferred URL to your <a href="/seo-tools/sitemap-generator">XML sitemap</a>, and review the crawl rules in <a href="/seo-tools/robots-txt-generator">robots.txt</a>.</p>
    `,
    benefits: [
      {
        title: "Generate JSON-LD",
        description: "Choose a schema type that matches the visible content of your page and copy the generated markup.",
      },
      {
        title: "Preview your metadata",
        description: "Compare title and description drafts in an approximate search preview, or check how social cards lay out.",
      },
      {
        title: "Check crawl signals",
        description: "Inspect a canonical tag and build XML sitemaps or robots.txt rules for public pages.",
      },
    ],
    faqs: [
      {
        question: "What is JSON-LD?",
        answer: "JSON-LD is a structured data format. It lets you describe content such as an article, a product, or a breadcrumb trail using named properties.",
      },
      {
        question: "What does the canonical tag checker report?",
        answer: "It fetches the public page URL you enter and reports its declared canonical URL, redirect path, and any canonical tag issues it can detect.",
      },
      {
        question: "Can an SEO preview show my exact Google snippet?",
        answer: "The preview estimates how the title and description might fit. Google chooses what to display based on the page and the search query.",
      },
      {
        question: "Does Google still show FAQ rich results?",
        answer: "Google retired FAQ rich results in May 2026. You can still publish useful questions and answers on the page and use FAQPage markup for consumers that support it.",
      },
      {
        question: "Should XML sitemaps contain redirects?",
        answer: "Include the preferred, indexable URLs you want search engines to discover. List the destination URL when a page has permanently moved.",
      },
    ],
  },
  "developer-tools": {
    slug: "developer-tools",
    name: "Developer Tools",
    title: "Free Developer Tools — JSON, CSV, Code & Encoding",
    description: "View and compare JSON, convert CSV, format HTML, CSS, JavaScript and SQL, or encode Base64. Use free tools directly in your browser.",
    h1: "Developer Tools",
    shortDesc: "Format code, inspect JSON, convert data, and generate QR codes in your browser.",
    color: "purple",
    iconName: "Code",
    subcategories: [],
    aboutHtml: `
      <p>Use the <a href="/developer-tools/json-viewer">JSON viewer</a> to inspect nested data or <a href="/developer-tools/json-compare">JSON Compare</a> to see what changed between two payloads.</p>
      <p>Format HTML, CSS, JavaScript, SQL, and XML. For a spreadsheet export, use <a href="/developer-tools/csv-to-json">CSV to JSON</a> to turn rows into objects, or <a href="/developer-tools/json-to-csv">JSON to CSV</a> to produce columns from records.</p>
    `,
    benefits: [
      {
        title: "Inspect and compare JSON",
        description: "Expand objects and arrays in JSON Viewer, or use JSON Compare to find added, removed, and changed values.",
      },
      {
        title: "Convert structured data",
        description: "Exchange tabular data between spreadsheets and applications with CSV to JSON and JSON to CSV.",
      },
      {
        title: "Work locally",
        description: "The code and data you enter are processed in your browser.",
      },
    ],
    faqs: [
      {
        question: "How do I open a large JSON object?",
        answer: "Paste it into JSON Viewer and expand the keys you need to inspect. Your browser’s memory determines how much data it can handle.",
      },
      {
        question: "How can I compare two JSON objects?",
        answer: "Paste each version into JSON Compare. It shows which values were added, removed, or changed.",
      },
      {
        question: "What does Base64 encoding do?",
        answer: "Base64 represents bytes as text. Use the Base64 Encoder to encode or decode text. It provides no encryption.",
      },
      {
        question: "Which code languages can I format?",
        answer: "QuickToolz has formatters for HTML, CSS, JavaScript, SQL, and XML. Each one provides controls for the formats it supports.",
      },
      {
        question: "Can I convert my spreadsheet export to JSON?",
        answer: "Export the sheet as CSV, then open CSV to JSON. Use the first row as column headers to give each JSON property a meaningful name.",
      },
    ],
  },
  "text-tools": {
    slug: "text-tools",
    name: "Text Tools",
    title: "Free Text Tools — Word Count, Characters & Case",
    description: "Count words and characters, estimate reading time, check an SMS length, or convert text to title case, uppercase, lowercase, and more.",
    h1: "Text Tools",
    shortDesc: "Check the length of a draft, see how many SMS segments a message needs, or change capitalization. Your browser processes the text.",
    color: "blue",
    iconName: "FileText",
    subcategories: [],
    aboutHtml: `
      <p>Use the <a href="/text-tools/word-counter">Word Counter</a> for an article or essay and the <a href="/text-tools/character-counter">Character Counter</a> for a short field or SMS draft. The <a href="/text-tools/case-converter">Case Converter</a> reformats headlines and code identifiers.</p>
      <p>To measure how quickly you type a passage, use the <a href="/typing-test">Typing Speed Test</a> for WPM and accuracy.</p>
    `,
    benefits: [
      {
        title: "Count text as you edit",
        description: "See words, characters with and without spaces, sentences, and paragraphs while you type or paste.",
      },
      {
        title: "Switch between prose and code styles",
        description: "Change capitalization or convert identifiers to styles such as camelCase, snake_case, and kebab-case.",
      },
      {
        title: "Estimate time and message length",
        description: "See reading and speaking times for a draft, or check the encoding and segment count for an SMS.",
      },
    ],
    faqs: [
      {
        question: "How accurate is the reading time calculator?",
        answer: "The Word Counter estimates silent reading at 238 words per minute and speaking at 130. Your pace can vary with the material and audience.",
      },
      {
        question: "Can I convert text cases in batch?",
        answer: "Paste multiple lines and choose a style. Identifier styles such as snake_case convert each line separately.",
      },
      {
        question: "Does the word counter count punctuation?",
        answer: "Punctuation does not count as a word by itself. It is included in character totals, and the counter keeps contractions and hyphenated compounds together where possible.",
      },
      {
        question: "Why can an emoji count as more than one unit in an SMS?",
        answer: "The character counter shows user-visible characters separately from SMS encoding units. An emoji can display as one character and use several units in the message.",
      },
      {
        question: "Is there support for markdown strings?",
        answer: "Yes, you can paste raw markdown files. Punctuation characters are counted, and word totals are calculated normally.",
      },
    ],
  },
  "pdf-tools": {
    slug: "pdf-tools",
    name: "PDF Tools",
    title: "Free PDF Tools — Merge, Compress, Convert & Edit",
    description: "Merge PDFs, reduce file size, extract pages, convert JPGs to PDF, or edit a document. Ten free tools process your files in your browser.",
    h1: "PDF Tools",
    shortDesc: "Combine documents, shrink scans, and turn photos into a PDF. Your files are processed in your browser.",
    color: "coral",
    iconName: "FileSpreadsheet",
    subcategories: [],
    aboutHtml: `
      <p>Use <a href="/pdf-tools/extract-pdf-pages">Extract PDF Pages</a> to save chosen pages in one file, <a href="/pdf-tools/split-pdf">Split PDF</a> to make several files, or <a href="/pdf-tools/delete-pdf-pages">Delete PDF Pages</a> to keep everything except the pages you select.</p>
      <p>Use <a href="/pdf-tools/pdf-to-jpg">PDF to JPG</a> when you need page images for a slide or an online form. For a document with a size limit, see the <a href="/blog/pdf-compress-free">PDF upload-size guide</a> for help choosing a compression setting.</p>
    `,
    benefits: [
      {
        title: "Work without uploading your files",
        description: "The tools read files from your device and process them in your browser. Downloads are separate copies.",
      },
      {
        title: "Check which pages go into the output",
        description: "Reorder files before merging, or use thumbnails to check which pages to extract or remove.",
      },
      {
        title: "Control image quality and page layout",
        description: "Choose a page size and margins when making a PDF from photos. Choose JPG or PNG and a resolution preset when exporting pages as images.",
      },
    ],
    faqs: [
      {
        question: "Does QuickToolz upload my PDF files?",
        answer: "The PDF tools process your files in your browser. The files you select and the passwords you enter are kept on your device.",
      },
      {
        question: "How do I merge multiple PDF files?",
        answer: "Choose two or more PDFs, drag the files into order or use the arrow buttons, then select Merge PDF. The merge tool accepts up to 50 MB total.",
      },
      {
        question: "Which image formats can I convert to PDF?",
        answer: "JPG to PDF accepts JPG, PNG, and WebP files. It places one image on each page in the order you choose.",
      },
      {
        question: "Should I split a PDF or extract its pages?",
        answer: "Use Split PDF to create several files from one document. Use Extract PDF Pages to place all selected pages in one new file.",
      },
      {
        question: "How do I reduce PDF size while keeping text selectable?",
        answer: "Choose the Lossless setting in Compress PDF. Its savings depend on how the document was built. The other settings can turn pages into JPEG images.",
      },
    ],
  },
  "image-tools": {
    slug: "image-tools",
    name: "Image Tools",
    title: "Free Image Tools — Compress, Resize & Convert",
    description: "Compress images, resize photos, crop to an aspect ratio, or convert between JPG, PNG, WebP, and AVIF. Process files in your browser.",
    h1: "Image Tools",
    shortDesc: "Shrink photos for uploads, resize and crop images, or convert them to another format. Your browser does the work.",
    color: "pink",
    iconName: "Image",
    subcategories: [],
    aboutHtml: `
      <p>Use the <a href="/image-tools/image-compressor">Image Compressor</a> when the file is too large, the <a href="/image-tools/image-resizer">Image Resizer</a> when a form asks for a specific width or height, and the <a href="/image-tools/image-cropper">Image Cropper</a> when you need a square or a different aspect ratio.</p>
      <p>Use the <a href="/image-tools/image-converter">Image Converter</a> to change file format. For vector artwork, the <a href="/image-tools/svg-optimizer">SVG Optimizer</a> keeps it scalable, while <a href="/image-tools/svg-to-png">SVG to PNG</a> exports it at a specific pixel size.</p>
    `,
    benefits: [
      {
        title: "Work on files in your browser",
        description: "Choose files from your device, then download the results. QuickToolz processes the images locally.",
      },
      {
        title: "Download a batch together",
        description: "Compress, resize, or convert multiple images with the same settings and download them in one ZIP.",
      },
      {
        title: "Keep transparent backgrounds",
        description: "Choose PNG or WebP for logos and graphics with transparent areas. JPEG fills these areas with white.",
      },
    ],
    faqs: [
      {
        question: "Should I compress, resize, or crop my image?",
        answer: "Compress to reduce file size. Resize to change pixel dimensions and keep proportions. Crop to remove part of the image or fit a new aspect ratio.",
      },
      {
        question: "Can I convert transparent PNGs to JPG?",
        answer: "Yes. Converting a transparent PNG to JPG fills transparent areas with white. Choose PNG or WebP if the output needs transparency.",
      },
      {
        question: "Can I prepare several images for the same upload limit?",
        answer: "Yes. Add them to the compressor and set a maximum size per image. Each download is checked against that limit. JPEG and WebP support this mode.",
      },
      {
        question: "Are my photos sent to any servers?",
        answer: "No. Your images never leave your local computer or phone. All processing is completed by your browser.",
      },
      {
        question: "Do the image tools handle animated GIFs?",
        answer: "The converter can open a GIF and export a single still image. For a moving result, keep the original GIF.",
      },
    ],
  },
  "business-tools": {
    slug: "business-tools",
    name: "Business Tools",
    title: "Free Business Tools — Invoice, Quote & Receipt PDFs",
    description: "Create PDF invoices, quotes, and payment receipts with line items, discounts, and tax. Preview your document and download it without an account.",
    h1: "Business Tools",
    shortDesc: "Create itemized invoices, quotes, and payment receipts. Preview the document, check the total, and download a PDF from your browser.",
    color: "purple",
    iconName: "Briefcase",
    subcategories: [],
    aboutHtml: `
      <p>Use the <a href="/business-tools/quote-generator">quote generator</a> to propose a price. When it’s time to request payment, create an <a href="/business-tools/invoice-generator">invoice</a>. After payment, issue a <a href="/business-tools/receipt-generator">receipt</a> for the amount actually received.</p>
      <p>All three work with line items, a document-level discount, and a single tax rate. Use Save my details to reuse your business contact details and preferred currency on the same browser.</p>
    `,
    benefits: [
      {
        title: "Browser-based document editing",
        description: "The form, preview, and PDF download are processed locally. Save your business details only if you want to reuse them.",
      },
      {
        title: "PDF download and printing",
        description: "Download the completed document as a PDF or print it from the browser.",
      },
      {
        title: "Reusable Company Profiles",
        description: "Reuse your business contact details, currency, and default tax settings in all three generators.",
      },
    ],
    faqs: [
      {
        question: "Are these business document generators free?",
        answer: "Yes. Every generator is free with no account, no subscription and no watermark on the output. They run in your browser, so the invoices and quotes you produce are never uploaded or stored.",
      },
      {
        question: "Can I save my business info for future invoices?",
        answer: "Select Save my details to store your business name, address, email, phone, currency, and tax settings in this browser.",
      },
      {
        question: "What currency formats are supported?",
        answer: "All generators support multiple global currency formats including USD ($), EUR (€), GBP (£), INR (₹), and AUD (A$).",
      },
      {
        question: "Are the documents I create legally valid?",
        answer: "The documents contain the fields a standard invoice or receipt needs, but requirements differ by country and tax regime. Check what your local tax authority requires — VAT or GST registration numbers in particular — before issuing them to clients.",
      },
      {
        question: "Is my customer and pricing data sent anywhere?",
        answer: "No. Every generator runs in your browser, and anything you save is stored in your own browser's local storage. Invoice amounts, client names and tax details never reach a server.",
      },
      {
        question: "Can I add my own logo and branding?",
        answer: "The generator creates a text-based PDF. To add a logo to a saved document, open the PDF in an editor that supports image placement.",
      },
      {
        question: "How do I edit a document after downloading it?",
        answer: "While the generator is open, edit the fields and download a new copy. When you return later, your saved business profile can prefill the form, and the client details and line items will need to be entered again.",
      },
    ],
  },
};
