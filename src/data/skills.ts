export const skillCategories = [
  { id: "languages", label: "Languages", title: "Programming languages", tools: ["JavaScript", "TypeScript", "PHP", "HTML5", "CSS3", "SQL"] },
  { id: "frontend", label: "Frontend", title: "Frontend engineering", tools: ["React.js", "Next.js", "Vue.js", "Astro", "Tailwind CSS", "DaisyUI", "shadcn/ui", "TanStack Query", "Alpine.js", "Swiper", "Responsive Design"] },
  { id: "backend", label: "Backend", title: "Backend engineering", tools: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Authentication", "Authorisation", "RBAC", "Middleware", "Zod"] },
  { id: "database", label: "Database", title: "Database management", tools: ["MongoDB", "MySQL", "PostgreSQL", "MariaDB", "Schema Design", "Database Backup"] },
  { id: "cms", label: "CMS", title: "CMS and e-commerce", tools: ["WordPress", "Payload CMS", "PrestaShop", "Headless CMS", "Content Modelling", "Custom Modules"] },
  { id: "infrastructure", label: "Infrastructure", title: "Cloud and infrastructure", tools: ["Docker", "Docker Compose", "Linux", "Vercel", "DigitalOcean", "Environment Management"] },
  { id: "seo", label: "SEO & performance", title: "SEO and performance", tools: ["Technical SEO", "Metadata", "Structured Data", "Lazy Loading", "Code Splitting", "Lighthouse", "Rendering Optimisation"] },
  { id: "security", label: "Security", title: "Application security", tools: ["DOMPurify", "Input Validation", "Dependency Auditing", "Secure Cookies", "Protected Routes", "Environment Variables"] },
  { id: "integrations", label: "Integrations", title: "Third-party services", tools: ["Cloudinary", "Resend", "reCAPTCHA", "External REST APIs", "Booking API Integration"] },
  { id: "tools", label: "Tools", title: "Developer tools", tools: ["Git", "GitHub", "GitHub CLI", "Postman", "VS Code", "Cursor", "Claude Code", "Chrome DevTools", "npm", "ESLint"] },
] as const;

export const professionalTools = new Set([
  "MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "TypeScript", "WordPress",
  "REST APIs", "PHP", "Payload CMS", "Headless CMS", "Content Modelling", "Docker",
  "Docker Compose", "Linux", "Technical SEO", "Metadata", "Structured Data", "Authentication",
  "Authorisation", "RBAC", "Middleware", "Protected Routes", "Lazy Loading", "Code Splitting",
  "Lighthouse", "Rendering Optimisation", "Zod", "DOMPurify", "Input Validation",
  "Dependency Auditing", "Environment Variables", "GraphQL", "Cloudinary", "Resend",
  "reCAPTCHA", "External REST APIs", "Vercel", "DigitalOcean", "GitHub", "Git",
  "Chrome DevTools", "Astro", "Vue.js", "npm", "Environment Management",
]);

export const explorationTools = new Set(["PrestaShop", "MySQL", "MariaDB", "Custom Modules"]);
