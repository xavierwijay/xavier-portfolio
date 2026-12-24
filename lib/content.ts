import portrait from "../public/images/personal/portrait.webp";
import speaking from "../public/images/personal/workspace.webp";

export const site = {
  name: "Xavier",
  familyName: "Wijaya",
  get fullName() {
    return this.name + " " + this.familyName;
  },
  location: "Indonesia",
  role: "Full Stack Developer",
  description:
    "I build thoughtful websites and web applications that bring design and engineering together.",
  github: "https://github.com/xavierwijay",
  email: "xavierwijayahere@gmail.com",
  linkedin: "https://www.linkedin.com/in/xavierwijaya/",
  instagram: "https://www.instagram.com/xavier.wijay/",
  upwork: "",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000",
};

export const images = {
  speaking: {
    src: speaking,
    alt: "Xavier Wijaya speaking into a microphone during a presentation",
  },
  portrait: {
    src: portrait,
    alt: "Monochrome portrait of Xavier Wijaya in a dark jacket",
  },
  coffee: "/images/projects/abby-coffee/table.webp",
  sculptures: [
    { src: "/images/chrome.webp", alt: "Liquid chrome X" },
    { src: "/images/knot.webp", alt: "Polished silver trefoil knot" },
    { src: "/images/bloom.webp", alt: "Six-point chrome bloom" },
  ],
};

export const background = {
  education:
    "My background is in Informatics Engineering at Universitas Kristen Satya Wacana (SWCU), where I served as president of the Informatics Engineering Student Union.",
  highlights: [
    {
      label: "Scholarship",
      title: "Bank Indonesia Scholarship",
      detail: "Awardee · GenBI",
    },
    {
      label: "Award",
      title: "Strategic Management Communication",
      detail: "Third place · PURE 2026",
    },
    {
      label: "Up next",
      title: "Apple Developer Academy @ UC Jakarta",
      detail: "Cohort 2 · 2027",
    },
  ],
};

export const expertise = [
  [
    "Frontend Development",
    "I build responsive interfaces with clear feedback for every action, from adding an item to a cart to filtering a directory.",
    "React, Next.js, Vue.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS",
  ],
  [
    "Backend Development",
    "I turn business rules into server logic, including who can change a record and how to handle an invalid request.",
    "Node.js, Express.js, Laravel, PHP, Python",
  ],
  [
    "Database Engineering",
    "I model the relationships behind a product and write queries for both individual records and reporting.",
    "PostgreSQL, MySQL, MongoDB",
  ],
  [
    "UI Implementation",
    "I translate designs into reusable components and work through the details that static screens leave open, like long labels and keyboard focus.",
    "Figma, responsive design, design systems",
  ],
  [
    "API Integration",
    "I connect interfaces to live services, accounting for slow requests, expired sessions and useful ways to retry.",
    "REST APIs, authentication, backend integration",
  ],
];

export const projects = [
  {
    slug: "peopleflow",
    summary:
      "A searchable employee directory and workforce dashboard, from the React interface to the reporting API.",
    title: "PeopleFlow",
    repo: "apple-hr-system",
    type: "Workforce dashboard",
    stack: ["React", "Express", "MongoDB", "Tailwind CSS", "Vite", "Node.js"],
    overview:
      "A workforce dashboard that connects a searchable employee directory with a wider view of hiring and team structure.",
    context:
      "A directory answers questions about one person. Planning a team also takes a view across departments, locations and joining dates.",
    problem:
      "Staff need to look up colleagues without seeing payroll data or getting access to administrative controls.",
    approach:
      "The React workspace requests data from an Express API. MongoDB aggregates headcount, hiring and location data in a single pipeline, with salary totals included for administrators only.",
    solution:
      "The overview pairs hiring trends with department and location breakdowns. The directory supports search, sorting and filters, with profile editing, CSV transfers and an audit view for administrators.",
    features: [
      "Searchable employee profiles",
      "Role-based administration",
      "CSV import and export",
      "Light and dark themes",
    ],
    captions: ["Workforce overview", "Employee directory"],
    note: "Local interface with simulated employee data",
  },
  {
    slug: "srengenge",
    summary:
      "A lighter mobile experience for a surf operator in Java, pairing coastal photography with interactive trip pricing and WhatsApp inquiries.",
    title: "Srengenge Surf Trip",
    repo: "revitalisasi-projek-srengene/tree/refactor/technical-modernization",
    type: "Tourism website",
    live: "https://www.srengengetrip.online/",
    stack: ["Astro 7.5.2", "TypeScript", "Swiper", "CSS", "Playwright"],
    overview:
      "I rebuilt Srengenge’s website so groups can explore the Pacitan coast, compare trips and check their total before messaging the team.",
    captions: [
      "Srengenge’s hand-lettered homepage over a photograph of the surf",
      "Surfin Pacitan for three passengers, with the group total in rupiah",
    ],
    story: {
      testing:
        "The mobile menu moves focus to the chosen section. Playwright regression tests cover keyboard navigation, gallery focus, group totals and WhatsApp links.",
      benchmark:
        "https://github.com/xavierwijay/revitalisasi-projek-srengene/blob/97e12de1449fc4a41b1fa08447d199d2927eb317/docs/PHASE_8_PROGRESS.md#controlled-performance",
      galleryImage: "/images/projects/srengenge/gallery.webp",
      challenge:
        "I wanted to keep Srengenge’s hand lettering and surf photography while making the site lighter on phones. Repeated package markup also meant a rate change could leave a WhatsApp quote out of date.",
      approach:
        "I built reusable Astro components around a single TypeScript catalog. Editing a price there updates the trip card, WhatsApp draft and structured offer for search engines on the next build.",
      pricing:
        "On the two-day Pacitan trip, changing the group size from one to three updates the total to Rp 2.850.000. WhatsApp opens with the trip, passenger count and total ready to review and send.",
      availability:
        "Only fixed-price trips show a calculator. Custom trips invite an inquiry, while unavailable trips sit in a separate list without a booking link.",
      gallery:
        "Six photographs introduce the trip, from surfing to yoga on a terrace. Visitors can browse all 15 in a lightbox. Responsive WebP previews keep the full-size files out of the initial download.",
      engineering:
        "I used shared design tokens and scoped CSS, hosted Poppins locally and replaced AOS with CSS animations that respect reduced-motion preferences.",
    },
  },
  {
    slug: "surya-panel",
    summary:
      "A solar installation portfolio that helps visitors compare projects and contact the team about their own site.",
    title: "Surya Panel Nusantara",
    repo: "surya-panel-nusantara",
    type: "Solar energy website",
    live: "https://surya-panel-nusantara.vercel.app/",
    stack: ["Astro", "TypeScript", "Tailwind CSS", "AOS"],
    overview:
      "A solar installation website that lets visitors explore services and inspect photographs of individual projects.",
    context:
      "Installation projects vary from rooftop systems to street lighting. Each needs enough room for the site details and the photographs that explain it.",
    problem:
      "Putting every photograph on the main page would make it harder to compare installations or find contact information on a phone.",
    approach:
      "Astro components separate the service overview from the portfolio. A TypeScript data file groups images by project, and browser scripts handle the mobile menu and gallery controls.",
    solution:
      "The homepage introduces services and answers common questions. Visitors can open a project in the portfolio, move through its images and reach the business through a floating contact menu.",
    features: [
      "Installation portfolio",
      "Project photo carousel",
      "Service and FAQ sections",
      "Mobile contact shortcuts",
    ],
    captions: ["Rooftop solar installation", "Installation portfolio"],
  },
  {
    slug: "abby-coffee",
    summary:
      "A mobile ordering prototype for customizing drinks, reviewing a cart and trying a simulated QRIS checkout.",
    title: "Abby Coffee Shop",
    repo: "abbycoffeshop",
    type: "Mobile ordering interface",
    stack: ["Astro", "JavaScript", "Tailwind CSS", "Local Storage"],
    overview:
      "A mobile café ordering prototype with a browsable menu, customizable items and a simulated QRIS checkout. The interface uses the name Brewline.co.",
    context:
      "Ordering at a table involves a series of small decisions, from choosing a drink to reviewing the total before payment.",
    problem:
      "A customer needs to see how extras and quantities affect the bill without losing a selection when they return to the menu.",
    approach:
      "Astro renders the page shell. A JavaScript menu module supplies product data and a client-side cart persists in local storage. Totals are recalculated as the order changes.",
    solution:
      "Category tabs narrow the menu. An item view groups the customization options, then checkout separates the subtotal and service charge. The final screen simulates payment without processing a transaction.",
    features: [
      "Category filtering",
      "Item customization",
      "Persistent cart",
      "QRIS payment simulation",
    ],
    captions: ["Mobile menu", "Drink customization"],
  },
];

export type Project = (typeof projects)[number];
export const shot = (project: Project, index: 1 | 2) =>
  `/images/projects/${project.slug}/${index}.webp`;
