// All portfolio content lives here, taken from the resume. Edit this file to update the site.

export const profile = {
  name: "Gowsikan Tamilselvan",
  firstName: "Gowsikan",
  roles: ["Full Stack Developer", "Frontend Specialist", "Team Lead of 4", "AI / RAG Builder"],
  location: "Chennai, India",
  email: "ttgowsikan@gmail.com",
  phone: "+91 9487709838",
  linkedin: "https://www.linkedin.com/in/gowsikan-tamil-731126203/",
  github: "https://github.com/gowsi-tamil",
  chatbotDemo: "https://aisdk-rag-chatbot.vercel.app/",
  resume: "/Gowsikan_Tamilselvan_Resume.pdf",
  tagline:
    "I build fast, SEO-friendly, beautifully crafted web experiences and AI-powered features for insurance and enterprise products, and I lead the team that ships them.",
  about: [
    "Software Development Engineer-I with 5+ years of experience building scalable full stack applications. Most of my work lives on the frontend, where I turn React and Next.js into high-performance, accessible, conversion-focused interfaces.",
    "At Star Health & Allied Insurance I lead a team of 4 developers: owning architecture decisions, task allocation, sprint planning, code reviews and mentoring, while partnering with Product, Marketing, SEO and Business teams.",
  ],
};

export const stats = [
  { value: 5, suffix: "+", label: "Years of experience" },
  { value: 30, suffix: "+", label: "Landing pages shipped" },
  { value: 4, suffix: "", label: "Developers led" },
  { value: 1, suffix: "", label: "Spot Award" },
];

export const techMarquee = [
  "Next.js", "React.js", "TypeScript", "Tailwind CSS", "HeroUI", "Material UI", "shadcn/ui",
  "Swiper.js", "Chart.js", "Framer Motion", "Node.js", "Express.js", "MongoDB", "PostgreSQL",
  "pgvector", "Redis", "Strapi CMS", "Google Gemini", "AI SDK", "Clerk", "GraphQL", "Salesforce",
];

// Proficiency values are self-rated, adjust them to what you are comfortable defending.
export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React.js / Next.js", level: 95 },
      { name: "TypeScript / JavaScript", level: 92 },
      { name: "Tailwind CSS", level: 94 },
      { name: "HeroUI / Material UI / shadcn", level: 90 },
      { name: "Swiper.js / Chart.js", level: 88 },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    items: [
      { name: "Node.js / Express.js", level: 82 },
      { name: "REST APIs / GraphQL", level: 84 },
      { name: "MongoDB / SQL", level: 78 },
      { name: "PostgreSQL + pgvector", level: 72 },
      { name: "Redis caching", level: 76 },
    ],
  },
  {
    id: "ai",
    label: "AI & Integrations",
    items: [
      { name: "RAG with Google Gemini", level: 78 },
      { name: "AI SDK (streaming)", level: 80 },
      { name: "Salesforce / Zoho CRM", level: 82 },
      { name: "Dynamic Yield / A/B testing", level: 76 },
      { name: "Clerk authentication", level: 80 },
    ],
  },
  {
    id: "seo",
    label: "SEO & Performance",
    items: [
      { name: "Core Web Vitals / LCP", level: 90 },
      { name: "Technical SEO (hreflang, sitemaps)", level: 90 },
      { name: "GTM / GA4 tracking", level: 85 },
      { name: "SSR / SSG", level: 92 },
      { name: "OWASP security basics", level: 74 },
    ],
  },
  {
    id: "lead",
    label: "Leadership",
    items: [
      { name: "Team leadership (4 devs)", level: 85 },
      { name: "Code reviews & mentoring", level: 85 },
      { name: "Sprint planning / Agile", level: 82 },
      { name: "Stakeholder collaboration", level: 88 },
      { name: "End-to-end ownership", level: 90 },
    ],
  },
];

export const radar = {
  labels: ["Frontend", "Next.js / React", "Backend", "AI / RAG", "SEO & Perf", "Leadership"],
  values: [95, 94, 80, 76, 90, 85],
};

export const experience = [
  {
    company: "Star Health & Allied Insurance Co. Ltd.",
    role: "Software Development Engineer – I",
    period: "Jan 2025 – Present",
    badge: "Spot Award winner",
    projects: [
      {
        name: "Lead Management & CRM Integration",
        points: [
          "Designed and built the complete Lead Management System from scratch with Next.js, Node.js, Salesforce, Zoho, MongoDB and REST APIs.",
          "Automated lead validation, UTM mapping, referral tracking, error logging and scheduled reporting across SEO pages, landing pages, articles and quote journeys.",
        ],
      },
      {
        name: "SEO Platform & Organic Pages",
        points: [
          "Built a reusable SEO architecture: dynamic metadata, canonicals, hreflang, redirects, multilingual content and dynamic sitemaps.",
          "Optimized Core Web Vitals (LCP) with image optimization, lazy loading, preloading and Redis caching on Strapi CMS.",
        ],
      },
      {
        name: "Marketing Landing Pages",
        points: [
          "Shipped 30+ responsive landing pages with Next.js, Tailwind, HeroUI and Material UI.",
          "Integrated Dynamic Yield personalization, A/B testing, reCAPTCHA and OTP-verified lead capture.",
        ],
      },
    ],
  },
  {
    company: "Godb Tech Private Limited",
    role: "Full Stack Developer (MERN Stack)",
    period: "Jul 2021 – Dec 2024",
    badge: "",
    projects: [
      {
        name: "Tagic Insurance: Health & Commercial Products",
        points: [
          "Designed REST and GraphQL APIs with Node.js, Express and MongoDB, secured with OAuth and consumed by multiple external insurance partners.",
          "Built reusable React and Redux modules across 4 enterprise insurance web applications.",
          "Implemented RabbitMQ messaging, Express middleware and Jest/Mocha/Jasmine test suites that cut QA defects.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "AI Insurance Document Chatbot",
    tag: "AI · RAG",
    gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
    description:
      "Chat with insurance policies in natural language. PDFs are chunked and embedded, then retrieved with pgvector so Gemini answers from the actual document, with streaming responses.",
    stack: ["Next.js", "AI SDK", "Gemini", "pgvector", "Neon", "Clerk"],
    link: profile.chatbotDemo,
    linkLabel: "Live demo",
    highlight: "Led a team of 4",
  },
  {
    title: "SEO Platform & Organic Pages",
    tag: "SEO · Performance",
    gradient: "from-sky-500 via-cyan-500 to-emerald-400",
    description:
      "A reusable SEO architecture for CMS-driven insurance pages: dynamic metadata, hreflang, sitemaps, Redis caching and Core Web Vitals tuning.",
    stack: ["Next.js", "Strapi", "Redis", "MongoDB", "GA4"],
    highlight: "LCP optimized",
  },
  {
    title: "Marketing Landing Pages",
    tag: "Frontend · UI",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    description:
      "30+ high-conversion landing pages built from a reusable component kit: carousels, dashboards, sticky CTAs and secure lead forms.",
    stack: ["React", "Tailwind", "HeroUI", "Material UI", "Swiper", "Chart.js"],
    highlight: "30+ pages",
  },
  {
    title: "CRM Lead Management System",
    tag: "Integrations",
    gradient: "from-emerald-400 via-teal-500 to-blue-500",
    description:
      "End-to-end lead capture and automated CRM sync with validation, UTM and referral tracking, error logging and scheduled reports.",
    stack: ["Next.js", "Node.js", "Salesforce", "Zoho", "MongoDB"],
    highlight: "Spot Award",
  },
  {
    title: "Tagic Insurance Platforms",
    tag: "Full Stack · MERN",
    gradient: "from-indigo-500 via-blue-500 to-cyan-400",
    description:
      "Partner-facing REST and GraphQL APIs and enterprise React applications with OAuth, RabbitMQ messaging and a strong automated test suite.",
    stack: ["React", "Redux", "Node.js", "GraphQL", "RabbitMQ"],
    highlight: "4 enterprise apps",
  },
];

export const education = {
  degree: "B.E. Electronics & Communication Engineering",
  school: "Sona College of Technology",
  period: "2016 – 2020",
};
