export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  badge?: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export const siteConfig = {
  name: "Afif Fakhriyadh Asri",
  title: "Afif Fakhriyadh Asri — Full Stack Software Engineer",
  url: "https://afif-dev.vercel.app",
  role: "Full Stack Software Engineer",
  tagline:
    "Building end-to-end web applications — from high-traffic platforms serving 1–2M monthly visits to resilient payment and POS systems.",
  pitch: {
    badge: "PRODUCTION ARCHITECTURE & REPOSITORIES",
    coreFocus: "High Traffic Platforms • ACID Integrity • Mathematical Idempotency",
    highlights: [
      {
        label: "Jepreto (PT Jepret Sana Sini)",
        text: "Photobooth platform serving 1–2M monthly visits & 200+ business clients, device licensing, Doku SNAP B2B & Duitku fallback, real-time queue, and internal HRIS.",
      },
      {
        label: "Payment Gateway Simulator",
        text: "Mathematical idempotency guarantees, ACID state machines, anti-SSRF webhook engine, and O(N+M) financial reconciliation (222 automated tests).",
      },
      {
        label: "BrewPOS (Coffee Shop Management)",
        text: "Pessimistic row locking (SELECT ... FOR UPDATE), recipe-based automated stock deduction, kitchen display workflows, and RBAC (60 tests / 380 assertions).",
      },
    ],
  },
  about:
    "Full-Stack Software Engineer and Informatics student at Telkom University with experience in building end-to-end web applications. Built Jepreto, a photobooth platform serving 1–2 million monthly visits and 200+ business clients, alongside a Point of Sale (POS) system, a payment gateway simulator, and responsive landing pages.",
  experiences: [
    {
      id: "jepreto",
      company: "PT Jepret Sana Sini (Jepreto)",
      role: "Software Engineer (Project Based)",
      location: "Jakarta, Indonesia",
      period: "Jun 2025 – Oct 2026",
      badge: "1–2M Monthly Visits • 200+ Clients",
      highlights: [
        "Contributor to Jepreto.com, an online photobooth platform with 1–2M monthly visits (Next.js, TypeScript, Prisma, MySQL, Redis).",
        "Built a device licensing platform serving 200+ photobooth businesses, with billing, renewals, device migration, audit trails, and multi-currency pricing.",
        "Integrated Doku SNAP B2B and Duitku with automatic gateway fallback, supporting creator balance management and withdrawals.",
        "Launched a real-time queue system with live TV boards, ticketing, and role-based access for on-site events.",
        "Developed a creator template ecosystem for print layouts and review workflows, plus internal HRIS tools for attendance, payroll, and invoicing.",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Redis", "Doku SNAP B2B", "Duitku"],
    },
    {
      id: "bethsaida",
      company: "Bethsaida Hospitals",
      role: "IT Infrastructure Intern",
      location: "Tangerang, Indonesia",
      period: "Jun 2023 – Des 2024",
      highlights: [
        "Assisted with network installation and basic switch configuration to support hospital IT infrastructure.",
        "Performed computer maintenance and hardware/software troubleshooting to resolve technical issues.",
      ],
      stack: ["Networking", "Switch Configuration", "IT Support", "Troubleshooting"],
    },
  ] as ExperienceItem[],
  education: [
    {
      institution: "Telkom University",
      degree: "Bachelor of Informatics Engineering (S1)",
      location: "Bandung, Indonesia",
      period: "Sep 2024 – Present",
    },
    {
      institution: "SMK Telkom Jakarta",
      degree: "Vocational High School, Software Engineering (RPL)",
      location: "Jakarta, Indonesia",
      period: "2021 – 2024",
    },
  ] as EducationItem[],
  skills: [
    { label: "Languages", value: "PHP, JavaScript, TypeScript" },
    { label: "Frontend & Mobile", value: "React.js, Next.js, Tailwind CSS, Figma, Flutter" },
    { label: "Backend & Data", value: "Laravel, Node.js, NestJS, REST API, WebSocket, Prisma, TypeORM, MySQL, MongoDB, PostgreSQL, Redis" },
    { label: "Domain & Tools", value: "Retail ERP, Double-Entry Accounting, Doku, Duitku, Git, Docker, Postman, Swagger" },
  ],
  email: "afiffakhriyadh2012@gmail.com",
  phone: "+62 852 1123 1393",
  github: "https://github.com/vendetta2020",
  linkedin: "https://www.linkedin.com/in/afif-fakhriyadh-asri",
  instagram: "https://instagram.com/nocentdumpp",
  cvUrl: "/cv.pdf",
  location: "Bandung, Indonesia",
  revision: "REV 03",
};
