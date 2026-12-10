export interface Project {
  slug: string;
  title: string;
  category: string;
  liveDemoLink: string;
  shortDescription: string;
  image: string;
  images?: string[];
  problem: string;
  strategy: string[];
  solution: string;
  results: { value: string; label: string }[];
  testimonial?: {
    quote: string;
    name: string;
    role: string;
  };
}

export const projects: Project[] = [
  {
    slug: "krumbistry",
    title: "KRUMBISTRY Bake Shop",
    category: "E-Commerce, POS & Admin Portal",
    liveDemoLink: "https://krumbistry.com",
    shortDescription:
      "A luxury e-commerce storefront, multi-device offline-first POS terminal, and enterprise admin portal built on Next.js, TypeScript, Prisma, and Neon PostgreSQL.",
    image: "/Krumbistry Bake Shop Case Study.png",
    images: [
      "/Krumbistry Bake Shop Case Study.png",
      "/Krumbistry Bakery Digital Ecosystem.png",
    ],
    problem:
      "KRUMBISTRY Bake Shop needed a unified digital ecosystem to serve both online luxury bakery customers and multi-branch in-store retail operations. Standard storefronts could not handle priced product variations, custom celebration cake inquiries with reference uploads, offline-resilient counter checkout with 80mm thermal printing, or centralized inventory and staff terminal control.",
    strategy: [
      "Built a responsive luxury storefront (/, /menu, /custom-orders, /checkout) with dynamic product variants, a persistent shopping bag, and custom cake inquiry uploads to Cloudinary.",
      "Engineered an offline-first multi-device POS terminal (/pos) using Dexie.js (IndexedDB) and a PWA service worker (/pos-sw.js) for uninterrupted counter sales and automatic sync.",
      "Implemented 80mm thermal receipt printing via isolated offscreen iframes, percentage/fixed PKR discounts, multi-method payments, and cash drawer shift reconciliation (/pos/register).",
      "Developed a protected Admin Portal (/admin) for catalog, priced variation presets, inventory movements, separated online vs. POS order fulfillment, staff PINs, and live Cloudinary + Neon storage monitoring.",
      "Secured all /pos/* and /admin/* routes with Edge HMAC-SHA256 middleware (crypto.subtle), HttpOnly cookies, bcryptjs PIN/password hashing, sliding-window rate limiting, and strict CSP/security headers.",
    ],
    solution:
      "A full-stack platform on Next.js 16 (App Router), React 19, TypeScript 5, Prisma ORM 6, and Neon Serverless PostgreSQL that unifies online customer ordering, an offline-capable retail POS with idempotent sync and conflict detection, and an enterprise operations portal—deployed on Vercel with Nodemailer notifications and WhatsApp Concierge integration.",
    results: [
      { value: "3-in-1", label: "Storefront, POS & Admin" },
      { value: "Offline", label: "IndexedDB POS Sync" },
      { value: "80mm", label: "Thermal Receipt Printing" },
      { value: "HMAC", label: "Edge Session Security" },
    ],
  },
  {
  slug: "thenorth-tactical",
  title: "TheNorthTactical",
  category: "Ecommerce & Full-Stack",
  liveDemoLink: "https://www.thenorthtactical.com/",

  shortDescription:
    "A custom full-stack ecommerce platform built for a tactical accessories retailer, combining a premium storefront with a powerful administration system.",

  image: "/thenorth-tactical/hero.jpg",

  images: [
    "/thenorth-tactical/hero.jpg",
    "/thenorth-tactical/homepage.jpg",
    "/thenorth-tactical/products.jpg",
    "/thenorth-tactical/product-detail.jpg",
    "/thenorth-tactical/cart.jpg",
    "/thenorth-tactical/checkout.jpg",
    "/thenorth-tactical/admin-dashboard.jpg",
    "/thenorth-tactical/admin-products.jpg",
    "/thenorth-tactical/admin-orders.jpg",
  ],

  problem:
    "TheNorthTactical needed more than a standard ecommerce storefront. The business required a scalable platform where customers could discover and purchase products while the team could manage products, inventory, orders, discounts, shipping, and customer activity from a centralized admin panel.",

  strategy: [
    "Designed a rugged, premium visual identity inspired by tactical and outdoor environments.",
    "Built a responsive ecommerce storefront focused on product discovery and conversion.",
    "Created a Shopify-style administration dashboard for store management.",
    "Structured the product system around variants, SKUs, pricing, inventory, and product images.",
    "Designed the commerce architecture around PostgreSQL and Prisma.",
    "Built the foundation for orders, discounts, reviews, wishlists, bundles, loyalty, and analytics.",
    "Designed the system to support weight-based shipping and multiple payment methods.",
  ],

  solution:
    "A custom full-stack ecommerce platform that combines a high-performance storefront with a centralized commerce management system, giving the business control over its catalog, inventory, orders, customers, and promotions.",

  results: [
    { value: "Full-Stack", label: "Custom ecommerce platform" },
    { value: "Admin", label: "Commerce management system" },
    { value: "PKR", label: "Pakistan-focused commerce" },
    { value: "Next.js", label: "Modern web architecture" },
  ],

  testimonial: {
    quote:
      "A custom ecommerce experience designed around our products and business operations.",
    name: "Noman ilyas",
    role: "Tactical Accessories Retailer",
  },
},
  {
    slug: "parkside-dental",
    title: "Parkside Dental",
    category: "Healthcare & Dental",
    liveDemoLink: "https://gleeful-tarsier-efbbb8.netlify.app/",
    shortDescription:
      "A modern dental clinic website focused on patient trust, appointment booking, accessibility, and search visibility.",
    image: "/parkside denstal .jpg",
    problem:
      "Parkside Dental relied on word of mouth and had almost no digital lead pipeline. Its generic template loaded slowly on mobile and its contact form was rarely used.",
    strategy: [
      "Designed a mobile-first patient experience.",
      "Added clear service pages for each treatment category.",
      "Built trust with reviews and before-and-after content.",
      "Simplified the appointment booking flow.",
      "Improved accessibility, SEO, and loading performance.",
    ],
    solution:
      "A clean healthcare website that makes services easy to understand, builds confidence through social proof, and guides visitors toward booking an appointment.",
    results: [
      { value: "+142%", label: "Qualified leads" },
      { value: "1.1s", label: "Mobile load time" },
      { value: "-54%", label: "Bounce rate" },
      { value: "Top 3", label: "Search ranking" },
    ],
    testimonial: {
      quote:
        "They didn't redesign our website - they rebuilt how we generate patients. Within three months we stopped relying on referrals.",
      name: "Dr. Sarah Okafor",
      role: "Principal Dentist, Parkside Dental",
    },
  },

  {
    slug: "meridian-analytics",
    title: "Meridian Analytics",
    category: "SaaS",
    liveDemoLink:
      "https://6a53daf48005fc46c3f90442--joyful-madeleine-74fb0e.netlify.app/#landing",
    shortDescription:
      "A premium SaaS marketing website designed to communicate product value clearly and increase trial signups.",
    image: "/meridian .jpg",
    problem:
      "Meridian Analytics had strong product-market fit, but its marketing site buried the value proposition under feature lists. The pricing page bounce rate reached 74%.",
    strategy: [
      "Rebuilt the homepage and pricing page around buyer outcomes.",
      "Created focused messaging for data, operations, and finance leaders.",
      "Simplified the free-trial flow from seven fields to two.",
      "Improved responsive layouts and page performance.",
    ],
    solution:
      "A conversion-focused SaaS website with polished UI, clear product storytelling, responsive components, and a streamlined path to starting a trial.",
    results: [
      { value: "+67%", label: "Trial signups" },
      { value: "-38%", label: "Bounce rate" },
      { value: "-31%", label: "Acquisition cost" },
      { value: "+22%", label: "Customer lifetime value" },
    ],
    testimonial: {
      quote:
        "Our previous agency built us a beautiful site that didn't convert. NexGenByte built us one that actually sells.",
      name: "Marcus Chen",
      role: "VP Marketing, Meridian Analytics",
    },
  },

  {
    slug: "volta-supply-co",
    title: "Volta Supply Co.",
    category: "Ecommerce",
    liveDemoLink:
      "https://jazzy-sprinkles-bc170a.netlify.app/#/home",
    shortDescription:
      "A performance-first ecommerce storefront with clean product presentation and a faster mobile shopping experience.",
    image: "/volta.jpg",
    problem:
      "Volta Supply Co. was sending significant ad spend to a Shopify storefront that loaded in over four seconds on mobile. Its conversion rate was only 1.1%.",
    strategy: [
      "Rebuilt the storefront with a custom Shopify theme.",
      "Optimized critical-path CSS and the image pipeline.",
      "Redesigned product detail pages for clearer decisions.",
      "Tested six product page layout variants.",
      "Improved mobile navigation and shopping flow.",
    ],
    solution:
      "A fast, intuitive storefront that puts products first, reduces friction across the shopping journey, and supports conversion on every screen size.",
    results: [
      { value: "0.8s", label: "Largest contentful paint" },
      { value: "+164%", label: "Conversion rate" },
      { value: "+29%", label: "Revenue uplift" },
      { value: "-18%", label: "Returns" },
    ],
    testimonial: {
      quote:
        "The speed alone would have paid for the project. The conversion rate improvement paid for it three times over.",
      name: "Priya Nair",
      role: "Head of Digital, Volta Supply Co.",
    },
  },

  {
    slug: "dr-romana-durrani",
    title: "Dr. Romana Durrani",
    category: "Healthcare",
    liveDemoLink: "https://www.drromanadurrani.com/",
    shortDescription:
      "A professional healthcare website designed to build patient trust, showcase specialist pain management services, and make it easier for patients to take the next step.",
    image: "/dr romana.jpg",
    problem:
      "The goal was to create a professional digital presence that clearly communicates Dr. Romana Durrani's expertise, services, treatment approach, and patient success stories while providing a trustworthy experience across devices.",
    strategy: [
      "Designed a modern healthcare-focused visual identity.",
      "Created clear service and treatment sections.",
      "Built a responsive experience for mobile and desktop.",
      "Added patient success stories and video content.",
      "Focused on trust, clarity, accessibility, and performance.",
      "Connected and configured the client's custom domain with secure HTTPS.",
    ],
    solution:
      "A polished healthcare website that presents specialist services clearly, strengthens patient confidence, and gives visitors an easy path to learn more about treatment options and the doctor's expertise.",
    results: [
      { value: "Live", label: "Professional website" },
      { value: "HTTPS", label: "Secure connection" },
      { value: "100%", label: "Responsive design" },
      { value: "Video", label: "Patient success story" },
    ],
    testimonial: {
      quote:
        "A professional and modern website that clearly represents my practice and makes it easier for patients to understand my services.",
      name: "Dr. Romana Durrani",
      role: "Pain Management Specialist",
    },
  },
];
