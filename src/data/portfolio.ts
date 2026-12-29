import type {
  EducationItem,
  NavItem,
  ProjectRecord,
  SkillItem,
} from "@/types/portfolio";

/**
 * Portfolio content grounded in PORT-T02 (`docs/portfolio-content.md`)
 * and HQ PORT-T05 authorization decisions (2026-12-28 / 2026-12-29).
 * Optional external URLs remain `null` until verified and approved.
 */
export const profile = {
  shortName: "Moustafa Kamel",
  fullName: "Moustafa Ahmed Kamel",
  roleTitle: "Junior Software Engineer",
  greeting: "Hi, I’m Moustafa.",
  heroHeadline: "Building web applications from interface to database.",
  supportingDescription:
    "React, Next.js and TypeScript developer expanding into backend engineering with Node.js and PostgreSQL.",
  location: "Giza, Egypt",
  primaryCta: "View projects",
  secondaryCta: "Get in touch",
  resumeUrl: "/resume/Moustafa-Kamel-CV.pdf" as string | null,
  portrait: {
    src: "/images/profile/moustafa-portrait.webp",
    alt: "Portrait of Moustafa Ahmed Kamel",
    width: 1060,
    height: 1490,
  },
} as const;

export const navigation: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const featuredProject: ProjectRecord = {
  id: "case-tracker",
  name: "Case Tracker",
  category: "Full-stack web application",
  status: "In development",
  featured: true,
  summary:
    "A full-stack legal case management application for organizing clients, cases and hearings through a role-based workspace.",
  description:
    "A full-stack legal case management application for organizing clients, cases and hearings through a role-based workspace.",
  highlights: [
    "Server-side role-based access control",
    "Relational PostgreSQL database design",
    "Client search and pagination",
    "Session invalidation and input validation",
    "PostgreSQL integration testing",
  ],
  visibleTechCount: 4,
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Drizzle ORM",
    "Auth.js",
    "Tailwind CSS",
    "shadcn/ui",
    "Zod",
    "React Hook Form",
    "Vitest",
    "bcrypt",
  ],
  sourceUrl: null,
  demoUrl: null,
  previewLabel: "Try Case Tracker interactive preview",
  previewGuide:
    "Search for a fictional client, then open a record to view sample case statuses.",
};

export const selectedProjects: readonly ProjectRecord[] = [
  {
    id: "freshcart",
    name: "FreshCart",
    category: "E-commerce storefront",
    featured: false,
    summary:
      "A responsive e-commerce storefront built with Next.js and TypeScript.",
    description:
      "Integrates a course-provided REST API into a multi-page shopping experience with product browsing, cart, wishlist, authentication and validated checkout forms.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Auth.js",
      "React Hook Form",
      "Zod",
      "REST API",
    ],
    visibleTechCount: 4,
    sourceUrl: "https://github.com/Moustafa-Kamel/fresh-cart-prject",
    demoUrl: "https://fresh-cart-prject.vercel.app",
    demoNote:
      "Course API demonstration; account and order workflows may require sign-in.",
    previewLabel: "Try FreshCart interactive preview",
    previewGuide:
      "Add sample items, then open the cart to adjust quantities or test the empty state.",
  },
  {
    id: "social-app",
    name: "Social App",
    category: "Social media application",
    featured: false,
    summary:
      "A React social platform focused on interactive feeds and server-state management.",
    description:
      "Consumes a REST API for posts, comments, likes, saved posts and notifications using TanStack Query and token-based authentication.",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Query",
      "React Router",
      "Vite",
      "Axios",
      "Tailwind CSS",
      "HeroUI",
      "React Hook Form",
      "Zod",
    ],
    visibleTechCount: 4,
    sourceUrl: "https://github.com/Moustafa-Kamel/social-app",
    demoUrl: "https://social-app-tau-eosin.vercel.app",
    demoNote: "Sign-in is required to explore the live application feed.",
    previewLabel: "Try Social App interactive preview",
    previewGuide:
      "Like or save the sample post, then switch to Saved to inspect your collection.",
  },
  {
    id: "cosmos",
    name: "COSMOS",
    category: "Space exploration dashboard",
    featured: false,
    summary:
      "A vanilla JavaScript dashboard for exploring space imagery, launches and planets.",
    description:
      "Integrates astronomy and spaceflight data from external APIs to practice asynchronous JavaScript, DOM rendering and responsive layouts without a framework.",
    technologies: [
      "HTML5",
      "Vanilla JavaScript",
      "Tailwind CSS",
      "NASA APOD API",
      "Launch Library API",
      "Planetary data API",
    ],
    visibleTechCount: 4,
    sourceUrl: "https://github.com/Moustafa-Kamel/COSMOS",
    // Live demo intentionally withheld pending upstream APOD issue and unit verification.
    demoUrl: null,
    demoNote:
      "Live demo temporarily withheld while upstream API fallback and planet units are reviewed.",
    previewLabel: "Try COSMOS interactive preview",
    previewGuide:
      "Choose a planet to inspect its approximate distance from the Sun in AU.",
  },
  {
    id: "nutriplan",
    name: "NutriPlan",
    category: "Food and nutrition planner",
    featured: false,
    summary:
      "A food discovery and nutrition tracking interface built with vanilla JavaScript.",
    description:
      "Combines recipe discovery, category filtering, barcode product lookup and daily nutrition logging through external APIs without a frontend framework.",
    technologies: [
      "HTML5",
      "Vanilla JavaScript",
      "Tailwind CSS",
      "Recipe API",
      "Open Food Facts API",
      "Plotly",
    ],
    visibleTechCount: 4,
    sourceUrl: "https://github.com/Moustafa-Kamel/NutriPlan-Food",
    demoUrl: "https://moustafa-kamel.github.io/NutriPlan-Food/",
    demoNote: "Uses external recipe and product data services.",
    previewLabel: "Try NutriPlan interactive preview",
    previewGuide:
      "Filter sample recipes by cuisine and select dishes to toggle your saved list.",
  },
] as const;

export const techStack: readonly SkillItem[] = [
  { id: "javascript", name: "JavaScript", darkColor: "#f4d960" },
  { id: "typescript", name: "TypeScript", darkColor: "#78b4ff" },
  { id: "react", name: "React", darkColor: "#5edbff" },
  { id: "nextjs", name: "Next.js", darkColor: "#f4f2ee" },
  { id: "tailwindcss", name: "Tailwind CSS", darkColor: "#52d6de" },
  { id: "nodejs", name: "Node.js", darkColor: "#98de87" },
  { id: "postgresql", name: "PostgreSQL", darkColor: "#92bdef" },
  { id: "git", name: "Git", darkColor: "#ff9067" },
] as const;

export const about = {
  heading: "About me",
  paragraphs: [
    "I’m a junior software engineer with a law degree from Cairo University and a completed frontend development track at Route Academy. I build web applications with React, Next.js and TypeScript.",
    "I’m developing my backend skills through Node.js, PostgreSQL and hands-on full-stack projects, and I’m looking for an engineering team where I can contribute, learn from experienced developers and grow into a backend-focused full-stack engineer.",
  ],
} as const;

export const education: readonly EducationItem[] = [
  {
    institution: "Route Academy",
    verificationUrl: "https://routeeg.com/verify/dkBxZLm6ZCrccZYEVq4Tog",
    program: "Full-Stack Web Development Program — Frontend Track",
    status: "Completed",
    completionDate: "November 2026",
    icon: "study",
  },
  {
    institution: "Cairo University",
    program: "Bachelor of Laws (LL.B.)",
    status: "Graduated",
    completionDate: "May 2024",
    icon: "school",
  },
] as const;

export const contact = {
  heading: "Let's talk",
  description:
    "I’m interested in junior software engineering roles, internships and web development collaborations. If my skills and projects fit what you’re building, I’d be happy to hear from you.",
  email: "moustafa.kameldv@gmail.com",
  links: {
    github: "https://github.com/Moustafa-Kamel",
    linkedin: "https://www.linkedin.com/in/moustafa-kamel-b9558a399/",
  },
} as const;

export const siteMetadata = {
  title: "Moustafa Ahmed Kamel | Junior Software Engineer",
  description:
    "Junior software engineer in Egypt building web applications with React, Next.js and TypeScript while developing backend skills in Node.js and PostgreSQL.",
  openGraphTitle: "Moustafa Ahmed Kamel — Junior Software Engineer",
  openGraphDescription:
    "Explore frontend and full-stack learning projects, including Case Tracker, FreshCart, Social App, COSMOS and NutriPlan.",
} as const;
