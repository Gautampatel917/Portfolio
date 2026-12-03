export const aiSkills = [
  { name: "Ollama", description: "Local LLM experimentation" },
  { name: "RAG", description: "Retrieval-augmented generation" },
  { name: "MCP", description: "Familiarity with tool connections" },
  { name: "Prompt engineering", description: "Structuring and refining prompts" },
] as const;

export const skillCategories = [
  {
    id: "languages", label: "Languages", title: "Programming languages",
    professional: ["JavaScript", "TypeScript"],
  },
  {
    id: "frontend", label: "Frontend", title: "Frontend engineering",
    professional: ["React.js", "Next.js", "Astro", "HTML5", "CSS3", "Tailwind CSS", "TanStack Query", "Swiper", "Responsive Design"],
  },
  {
    id: "backend", label: "Backend", title: "Backend engineering",
    professional: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Authentication", "Authorisation", "RBAC", "Middleware", "Zod", "JWT"],
  },
  {
    id: "database", label: "Database", title: "Database management",
    professional: ["MongoDB", "MySQL", "PostgreSQL", "Prisma", "SQL"],
    exploration: ["MariaDB", "Schema Design"],
  },
  {
    id: "cms", label: "CMS", title: "CMS and e-commerce",
    professional: ["WordPress", "Payload CMS", "Headless CMS", "Content Modelling", "Storyblok"],
  },
  {
    id: "infrastructure", label: "Infrastructure", title: "Cloud and infrastructure",
    professional: ["Docker", "Docker Compose", "Linux", "Vercel", "DigitalOcean", "Environment Management", "Render", "AWS S3"],
  },
  {
    id: "seo", label: "SEO & performance", title: "SEO and performance",
    professional: ["Technical SEO", "Metadata", "Structured Data", "Lazy Loading", "Code Splitting", "Lighthouse", "Rendering Optimisation", "Google Analytics", "Google Search Console"],
  },
  {
    id: "security", label: "Security", title: "Application security",
    professional: ["DOMPurify", "Input Validation", "Dependency Auditing", "Secure Cookies", "Protected Routes", "Environment Variables"],
  },
  {
    id: "integrations", label: "Integrations", title: "Third-party services",
    professional: ["Cloudinary", "Resend", "reCAPTCHA", "External REST APIs", "Booking API Integration", "Stripe", "Firebase"],
  },
  {
    id: "tools", label: "Tools", title: "Developer tools",
    professional: ["Git", "GitHub", "GitHub CLI", "Postman", "VS Code", "Cursor", "Claude Code", "Chrome DevTools", "npm", "ESLint", "Vitest", "Jest"],
  },
] as const;
