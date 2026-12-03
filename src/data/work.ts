export type Tone = "pink" | "blue" | "yellow" | "green" | "purple" | "orange" | "white";
export type Prop = "wave" | "laptop" | "bulb" | "shield" | "boxes" | "search" | "rocket" | "puzzle" | "coffee" | "mail";

export type Capability = {
  id: string;
  title: string;
  tone: Tone;
  visual: Prop;
  overview: string;
  tools: string[];
  responsibilities: string[];
  challenge: string;
  approach: string;
  exploration?: boolean;
};

export const capabilities: Capability[] = [
  {
    id: "full-stack", title: "Full-Stack Applications", tone: "pink", visual: "laptop",
    overview: "Building end-to-end web applications using modern frontend and backend technologies.",
    tools: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    responsibilities: [
      "Developing reusable frontend components",
      "Implementing backend functionality and building client and admin workflows",
      "Contributing to sign-in, patient messaging, notification settings and validation in a healthcare platform",
    ],
    challenge: "Supporting project ordering, design workflows and subscriptions across client and admin portals for a B2B SaaS platform.",
    approach: "Contributed to client and admin workflows and dynamic roles and permissions in the project and subscription management platform.",
  },
  {
    id: "wordpress", title: "WordPress Integration", tone: "yellow", visual: "puzzle",
    overview: "Integrating WordPress content and functionality with modern web applications.",
    tools: ["WordPress", "REST APIs", "PHP"],
    responsibilities: ["Working with WordPress content", "Integrating CMS functionality with web applications"],
    challenge: "Making CMS-managed content available in a separate application.",
    approach: "Integrated WordPress content and functionality through web application interfaces.",
  },
  {
    id: "headless", title: "Headless CMS Development", tone: "blue", visual: "bulb",
    overview: "Building dynamic content-driven applications, custom content models and reusable content structures.",
    tools: ["Payload CMS", "WordPress", "Headless CMS", "REST APIs", "Next.js", "MongoDB", "Cloudinary"],
    responsibilities: ["Defining content models", "Building reusable content structures", "Developing protected partner resources and media workflows"],
    challenge: "Give travel agents and media partners access to the right resources in a private hospitality portal.",
    approach: "Developed protected resources, role-based access, advanced filtering, media management and bulk downloads.",
  },
  {
    id: "containers", title: "Containerisation", tone: "green", visual: "boxes",
    overview: "Creating containerised application environments and managing local development services.",
    tools: ["Docker", "Docker Compose", "Linux"],
    responsibilities: ["Setting up containerised application environments", "Managing local development services"],
    challenge: "Keeping local development services consistent.",
    approach: "Created containerised environments and managed their local services.",
  },
  {
    id: "seo", title: "Technical SEO", tone: "purple", visual: "search",
    overview: "Implementing search-friendly website structures and technical SEO improvements.",
    tools: ["Metadata", "Structured Data", "Sitemap", "Robots.txt", "Semantic HTML"],
    responsibilities: ["Implementing technical SEO", "Working on search-friendly page structure"],
    challenge: "Making page structure and content easier for search engines to interpret.",
    approach: "Implemented technical SEO improvements alongside search-friendly website structure.",
  },
  {
    id: "auth", title: "Authentication & RBAC", tone: "orange", visual: "shield",
    overview: "Working with authentication flows, protected routes, role-based access control and permission management.",
    tools: ["Authentication", "Authorisation", "Cookies", "Middleware", "RBAC"],
    responsibilities: ["Implementing authentication", "Managing permissions and protected routes"],
    challenge: "Enforcing access according to a user’s permissions.",
    approach: "Worked with authentication flows, protected routes and role-based permission management.",
  },
  {
    id: "performance", title: "Performance Optimisation", tone: "yellow", visual: "rocket",
    overview: "Identifying performance bottlenecks, improving component behaviour and optimising resource loading.",
    tools: ["Lazy Loading", "Code Splitting", "React.js", "Lighthouse"],
    responsibilities: ["Investigating rendering overhead", "Improving component behaviour and resource loading"],
    challenge: "Unnecessary calculations, rendering overhead and resource loading.",
    approach: "Implemented lazy loading, event throttling and component lifecycle improvements.",
  },
  {
    id: "security", title: "Application Security", tone: "blue", visual: "shield",
    overview: "Improving application security through input validation, sanitisation, dependency remediation and secure configuration.",
    tools: ["Zod", "DOMPurify", "npm Audit", "Environment Variables"],
    responsibilities: ["Improving validation and sanitisation", "Remediating dependencies and reviewing configuration"],
    challenge: "Security vulnerabilities and insufficient input validation.",
    approach: "Implemented sanitisation, validation, dependency remediation and secure environment configuration.",
  },
  {
    id: "integrations", title: "Third-Party Integrations", tone: "pink", visual: "puzzle",
    overview: "Connecting external APIs and third-party services with web applications.",
    tools: ["REST APIs", "GraphQL", "Cloudinary", "Resend", "reCAPTCHA", "Stripe"],
    responsibilities: ["Integrating external APIs", "Connecting applications to third-party services"],
    challenge: "Support subscription billing in a B2B SaaS platform and media management in a private hospitality portal.",
    approach: "Contributed to a platform supporting Stripe payments and developed media workflows on a portal that used Cloudinary.",
  },
  {
    id: "cloud", title: "Cloud & Deployment", tone: "purple", visual: "rocket",
    overview: "Deploying applications and working with development, staging and production environments.",
    tools: ["Vercel", "DigitalOcean", "GitHub", "Linux"],
    responsibilities: ["Working with staging and production deployments", "Managing version control"],
    challenge: "Managing application behaviour across development, staging and production.",
    approach: "Worked with deployments and application configuration across environments.",
  },
  {
    id: "debugging", title: "Production Debugging", tone: "orange", visual: "search",
    overview: "Investigating production-specific issues, identifying root causes and implementing reliable fixes.",
    tools: ["Chrome DevTools", "Git", "React.js", "Debugging"],
    responsibilities: ["Investigating production issues", "Tracing application behaviour and implementing fixes"],
    challenge: "Intermittent blank pages during browser refresh in production.",
    approach: "Investigated component behaviour and premature video loading, then implemented on-demand video loading.",
  },
  {
    id: "modernisation", title: "Application Modernisation", tone: "green", visual: "bulb",
    overview: "Upgrading frameworks, improving codebase maintainability and removing unnecessary dependencies.",
    tools: ["Node.js", "Astro", "Vue.js", "npm", "Git"],
    responsibilities: ["Upgrading frameworks", "Cleaning up dependencies and runtime configuration"],
    challenge: "Outdated frameworks, unnecessary dependencies and inconsistent runtime configuration.",
    approach: "Upgraded frameworks, removed redundant packages and standardised Node.js versions.",
  },
  {
    id: "ecommerce", title: "E-commerce Exploration", tone: "white", visual: "boxes",
    overview: "Exploring e-commerce architecture, store configuration and custom module development.",
    tools: ["PrestaShop", "PHP", "MySQL", "MariaDB"],
    responsibilities: ["Exploring store configuration", "Learning how custom modules extend a store"],
    challenge: "Understanding how a store is configured and extended.",
    approach: "Hands-on exploration of PrestaShop architecture, configuration and module development.",
    exploration: true,
  },
];

export const challenges = [
  { id: "debugging", title: "Blank pages on refresh" },
  { id: "security", title: "Stronger application security" },
  { id: "performance", title: "Less work for the browser" },
  { id: "modernisation", title: "Modernising a legacy stack" },
].map(({ id, title }) => {
  const { challenge, approach, tone, visual } = capabilities.find((item) => item.id === id)!;
  return { id, title, challenge, approach, tone, visual };
});
