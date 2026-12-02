export interface SectionBreakdown {
  title: string;
  content: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  fullTags: string[];
  image: string;
  githubUrl: string;
  sections: SectionBreakdown[];
}

export const projects: Project[] = [
  {
    slug: "payment-gateway",
    number: "01",
    title: "Payment Gateway Simulator",
    subtitle: "Modular payment gateway backend engineered for merchant management, transaction processing, and refund workflows.",
    description:
      "Modular payment gateway backend featuring merchant management, transaction processing, refund workflows, API credential management, and automated testing.",
    bullets: [
      "Engineered a modular payment gateway backend featuring merchant management, transaction processing, and refund workflows.",
      "Implemented API credential management, webhook handling, and security controls (anti-SSRF & HMAC-SHA256) to strengthen API reliability.",
      "Validated backend services through 222 automated tests covering transaction workflows, idempotency, refunds, and authorization.",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM"],
    fullTags: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Next.js", "222 Tests"],
    image: "/screens/gateway.png",
    githubUrl: "https://github.com/vendetta2020/PaymentGateway_Sandbox",
    sections: [
      {
        title: "Mathematical Idempotency Guarantee",
        content:
          "Every payment mutation requires a unique Idempotency-Key. If network timeouts cause cashiers to press 'Pay' repeatedly, the engine guarantees zero duplicate charges or orphaned ledger entries.",
      },
      {
        title: "ACID Transaction State Machine",
        content:
          "Payment lifecycle transitions (Pending, Paid, Expired, Failed) are locked with strict ACID transactions in PostgreSQL. Illegal or out-of-order state jumps are impossible.",
      },
      {
        title: "Anti-SSRF Webhook Dispatcher",
        content:
          "Outbound webhook dispatcher validates DNS resolution and blocks private IP subnets before payload dispatch. Notifications are cryptographically signed with HMAC-SHA256 and retried via exponential backoff.",
      },
      {
        title: "Isolated Multi-Tenant Security",
        content:
          "Merchant accounts feature isolated sandbox and production API keys. Transaction logs, audit trails, and customer credentials are fully segregated across enterprise tenants.",
      },
    ],
  },
  {
    slug: "brewpos",
    number: "02",
    title: "BrewPOS — Coffee Shop Management",
    subtitle: "Full-stack POS system with recipe-based stock deduction, kitchen display workflows, and role-based access control.",
    description:
      "Full-stack point-of-sale (POS) system integrating order processing, cashier sessions, recipe-based stock deduction, kitchen display workflows, and sales reporting.",
    bullets: [
      "Engineered a full-stack point-of-sale (POS) system integrating order processing, cashier sessions, and payment workflows.",
      "Developed inventory management and recipe-based stock deduction with auditable stock movements and inventory restoration for voided orders.",
      "Implemented kitchen display workflows, sales reporting, and role-based access control (RBAC) to support daily coffee shop operations.",
    ],
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    fullTags: ["Laravel", "PHP", "MySQL 8", "Livewire 3", "Alpine.js", "60 Tests"],
    image: "/screens/brewpos.png",
    githubUrl: "https://github.com/vendetta2020/BrewPOS",
    sections: [
      {
        title: "Recipe-Level Automated Deduction",
        content:
          "Ordering one Caramel Latte atomically deducts 18g espresso, 200ml milk, and 20ml syrup. Business owners monitor real-time gross margins per SKU rather than approximations.",
      },
      {
        title: "Guaranteed Zero Negative Stock",
        content:
          "Two cashiers checkout the last remaining inventory item at the exact same millisecond? Only one succeeds. Handled via pessimistic row locking (SELECT ... FOR UPDATE) and MySQL 8 strict check constraints.",
      },
      {
        title: "Real-Time Kitchen Display Feed",
        content:
          "Settled orders instantly appear on the barista kitchen display via Livewire 3 & Alpine.js with zero full-page reloads. Preparation time and latency are tracked end-to-end.",
      },
      {
        title: "Tamper-Proof Shift Reconciliation",
        content:
          "Physical drawer cash reconciles against digital audit ledgers; discrepancy logs are locked and cryptographically timestamped.",
      },
    ],
  },
];

export const additionalProjects = [
  {
    number: "03",
    title: "Landing Pages & Company Profile Websites",
    tags: ["React.js", "Next.js", "Tailwind CSS"],
    description:
      "Developed responsive landing pages and company profile websites with user-focused layouts and modern frontend interfaces.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
