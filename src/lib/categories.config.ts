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
    title: "Online Calculators — Finance, Health & Grades",
    description: "Access our suite of free online calculators for health, finance, education, and mathematics. Get fast, accurate results without signup.",
    h1: "Calculators",
    shortDesc: "Compute values, estimate savings, and track health metrics with our collection of online calculators. Browse our categories below.",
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
      <p>Calculators are essential digital tools designed to simplify complex mathematical, financial, and scientific computations. Whether you are budgeting your monthly expenses, planning your retirement, tracking health metrics like BMI, or checking dates, online calculators offer instantaneous, error-free results that save you time and administrative effort.</p>
      <p>Our calculators run entirely inside your browser. This means your personal inputs, savings balances, or medical details are never sent to a remote server, ensuring complete confidentiality. Simply browse our specialized subcategories below to find the specific calculation tool you need.</p>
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
        answer: "Yes. All calculators are programmed using standard industry formulas (such as the WHO BMI formula or standard financial amortization formulas) and are double-checked for correctness.",
      },
      {
        question: "How do I filter calculators by category?",
        answer: "You can click on the subcategory filter tabs at the top of the calculators section to narrow your view to Finance, Health, Education, Math, or Date calculators.",
      },
      {
        question: "Is my personal data saved when using the calculators?",
        answer: "No. Your inputs are processed locally in real time. Certain calculators (like the Net Worth Calculator) may optionally save progress to your browser's localStorage for convenience, but no data is ever transmitted to our servers.",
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
    title: "SEO Tools — Schema Markup & Meta Tags",
    description: "Generate JSON-LD, preview title tags and meta descriptions, check canonical URLs, and create robots.txt or XML sitemaps. Free SEO tools.",
    h1: "SEO Tools",
    shortDesc: "Create JSON-LD and metadata, preview search snippets and social cards, or check how a public URL declares its canonical.",
    color: "amber",
    iconName: "Search",
    subcategories: [],
    aboutHtml: `
      <p>These SEO tools help you prepare and review the tags and files that describe a website. Check which canonical URL a page declares, generate an XML sitemap from a list of URLs, or build JSON-LD for content such as articles and products.</p>
      <p>Use the title and description previews to compare wording before you publish. Google can use other text from the page to generate the title link and snippet for a particular search.</p>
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
    title: "Free Developer Tools — Format Code, Convert Data",
    description: "Format HTML, CSS, JavaScript and SQL, compare JSON, convert CSV, or encode Base64. Use free developer tools in your browser.",
    h1: "Developer Tools",
    shortDesc: "Format code, inspect JSON, convert data, and generate QR codes in your browser.",
    color: "purple",
    iconName: "Code",
    subcategories: [],
    aboutHtml: `
      <p>Developer tools help you inspect, format, and convert code and data. Use the JSON Viewer to expand nested data or JSON Compare to see what changed between two versions.</p>
      <p>Use the code formatters to reindent HTML, CSS, JavaScript, SQL, or XML. For data exports, convert rows from CSV to JSON, or turn an array of flat JSON objects into CSV.</p>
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
    title: "Text Tools — Count Words & Convert Cases Online",
    description: "Count words, sentences, and reading times, or convert string cases online. Fast, secure, browser-only text utility toolbox.",
    h1: "Text Tools",
    shortDesc: "Analyze word counts, check reading statistics, and format text layouts. Standard browser utilities for writers, editors, and students.",
    color: "blue",
    iconName: "FileText",
    subcategories: [],
    aboutHtml: `
      <p>Text tools help copywriters, students, and content creators edit, format, and audit string layouts. Common tasks like counting characters, tracking sentence structures, checking reading durations, or converting uppercase titles into camelCase require fast, dedicated editors.</p>
      <p>Our text utilities require no internet connectivity. Type, paste, or format copy completely offline while maintaining formatting structures.</p>
    `,
    benefits: [
      {
        title: "Exact Analytics",
        description: "Get detailed readouts of characters, words, sentences, spaces, and estimated reading speeds.",
      },
      {
        title: "1-Click Case Toggles",
        description: "Instantly convert copy between UPPERCASE, lowercase, Title Case, sentence case, and slugify formats.",
      },
      {
        title: "No Content Transmission",
        description: "Your copy, emails, draft articles, and notes remain inside your browser, ensuring secrecy.",
      },
    ],
    faqs: [
      {
        question: "How accurate is the reading time calculator?",
        answer: "Reading speed is calculated using the average adult reading rate of 200 words per minute (WPM). Actual reading speeds may vary based on complexity.",
      },
      {
        question: "Can I convert text cases in batch?",
        answer: "Yes. Paste any block of text and select your target case; the tool will format the entire block instantly.",
      },
      {
        question: "Does the word counter count punctuation?",
        answer: "No, standard punctuation is stripped before counting words, but it is factored into the total character counts.",
      },
      {
        question: "Are there shortcuts for copying text?",
        answer: "Yes, all text tools feature quick-access 'Copy' buttons that place the formatted text into your clipboard.",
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
    title: "PDF Tools — Merge, Split & Compress",
    description: "Merge PDF files, split or extract pages, reduce file size, and convert JPGs to PDF. Free PDF tools that process files in your browser.",
    h1: "PDF Tools",
    shortDesc: "Merge, split, compress, convert, and edit PDFs directly in your browser.",
    color: "coral",
    iconName: "FileSpreadsheet",
    subcategories: [],
    aboutHtml: `
      <p>Portable Document Format (PDF) files are the standard for document sharing, but managing them often requires specialized editing tools. Tasks like compiling multiple invoices, extracting specific chapters, or optimizing sizes for email attachments can be tedious.</p>
      <p>Most online converters upload your sensitive contracts and bills to a cloud server to process them. Our PDF utilities are engineered to run completely on the client side using JavaScript libraries. Your documents never leave your computer, protecting your identity and privacy.</p>
    `,
    benefits: [
      {
        title: "Absolute Document Safety",
        description: "Processing is completed entirely in your browser using pdf-lib. Your confidential documents are never uploaded.",
      },
      {
        title: "Fast Local Merging & Splitting",
        description: "Combine files or extract page selections instantly without waiting for slow upload/download cycles.",
      },
      {
        title: "Image Converter Integrations",
        description: "Easily pack JPG/PNG images into clean, formatted multi-page PDFs, or extract pages as high-res JPGs.",
      },
    ],
    faqs: [
      {
        question: "Is it safe to merge my bank statements or contracts here?",
        answer: "Yes. Processing is completed entirely inside your browser's local sandbox memory. No file data is sent over the internet, making it 100% private.",
      },
      {
        question: "How do I merge multiple PDF files?",
        answer: "Upload your PDFs, drag cards to reorder pages as needed, and click the Merge button to compile and download the output.",
      },
      {
        question: "Can I convert images to PDF?",
        answer: "Yes, the JPG to PDF tool accepts multiple images, scales them to fit pages, and packs them into a single PDF document.",
      },
      {
        question: "Is there a file count limit for merging?",
        answer: "You can merge up to 20 files at once, though total memory is dependent on your browser window capacity.",
      },
      {
        question: "Why is the PDF compression step necessary?",
        answer: "Compression removes redundant metadata and optimizes image resolutions inside the PDF, making the file small enough to share via email or upload to online portals.",
      },
    ],
  },
  "image-tools": {
    slug: "image-tools",
    name: "Image Tools",
    title: "Image Tools — Compress, Resize & Convert",
    description: "Compress file sizes, resize dimensions, and convert images between JPG, PNG, WEBP, and GIF in your browser without uploading to any server.",
    h1: "Image Tools",
    shortDesc: "Optimize web images, convert file formats, and scale dimensions. Safe local processing using the HTML5 Canvas API.",
    color: "pink",
    iconName: "Image",
    subcategories: [],
    aboutHtml: `
      <p>Images represent the bulk of web bandwidth consumption. Optimizing them by compressing size, scaling pixel dimensions, or converting to modern formats like WEBP is crucial for maintaining fast page speeds and conserving disk space.</p>
      <p>Using the HTML5 Canvas API, our image suite handles conversions, crops, and compressions locally on your device. Easily process batches of up to 20 files, adjust quality factors, fill transparent PNG regions before JPG export, and download results as a consolidated ZIP file.</p>
    `,
    benefits: [
      {
        title: "Secure Client-Only Canvas",
        description: "Conversions are performed locally using HTML5 Canvas drawing, ensuring your private photos stay private.",
      },
      {
        title: "Batch Compression & ZIP Download",
        description: "Compress or convert multiple images simultaneously, then compile them into a single ZIP archive instantly.",
      },
      {
        title: "Modern Formats Support",
        description: "Easily export files to WEBP to cut file sizes by 75%+ while preserving transparent backgrounds.",
      },
    ],
    faqs: [
      {
        question: "How does local image compression work?",
        answer: "The browser loads the image and draws it onto a canvas. When exporting, it applies quality parameters to compress JPEG/WEBP data on the client side.",
      },
      {
        question: "Can I convert transparent PNGs to JPG?",
        answer: "Yes. Because JPG does not support transparency, our converter lets you choose a custom background color (white by default) to fill transparent areas.",
      },
      {
        question: "What is the benefit of WEBP conversion?",
        answer: "WEBP images are typically 25% to 35% smaller than PNGs and JPGs at identical visual quality, which improves website load speeds.",
      },
      {
        question: "Are my photos sent to any servers?",
        answer: "No. Your images never leave your local computer or phone. All processing is completed by your browser.",
      },
      {
        question: "Do the image tools handle animated GIFs?",
        answer: "Yes, but only the first frame is converted since canvas-based conversion does not compile multi-frame GIF animations.",
      },
    ],
  },
  "business-tools": {
    slug: "business-tools",
    name: "Business Tools",
    title: "Business Tools — Invoices, Quotes & Receipts",
    description: "Generate downloadable PDF invoices, price quotes, and payment receipts online. Free, professional document generators with client-side privacy.",
    h1: "Business Tools",
    shortDesc: "Create professional business documents, client quotes, invoices, and payment receipts with instant vector PDF downloads.",
    color: "purple",
    iconName: "Briefcase",
    subcategories: [],
    aboutHtml: `
      <p>Business tools streamline financial documentation and client management for freelancers, small business owners, and agencies. Standard business workflows require fast, professional tools to generate invoices, formal estimate quotes, and payment receipts.</p>
      <p>Our business document generators operate entirely inside your browser memory. Your client records, pricing models, line items, and company branding remain 100% confidential and local to your device.</p>
    `,
    benefits: [
      {
        title: "100% Client-Side Privacy",
        description: "Your invoices, billing figures, and customer details are stored locally in your browser and never uploaded.",
      },
      {
        title: "Instant Vector PDF Export",
        description: "Generate crisp, printable PDF documents directly without waiting for cloud rendering queues.",
      },
      {
        title: "Reusable Company Profiles",
        description: "Save your business logo, address, and tax information locally to reuse across invoices, quotes, and receipts.",
      },
    ],
    faqs: [
      {
        question: "Are these business document generators free?",
        answer: "Yes. Every generator is free with no account, no subscription and no watermark on the output. They run in your browser, so the invoices and quotes you produce are never uploaded or stored.",
      },
      {
        question: "Can I save my business info for future invoices?",
        answer: "Yes. Your business profile (name, logo, contact info, tax ID) is saved in your browser's local storage for automatic reuse.",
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
        answer: "Yes. Upload a logo and it is embedded directly into the generated PDF. It is saved with your business profile so you only have to add it once.",
      },
      {
        question: "How do I edit a document after downloading it?",
        answer: "Reopen the generator and adjust the saved details, then download again. To annotate or correct a PDF you have already issued, use the Edit PDF tool.",
      },
    ],
  },
};
