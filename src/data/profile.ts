type Profile = {
  name: string;
  firstName: string;
  brand: string;
  title: string;
  location: string;
  years: string;
  slogan: { lead: string; highlight: string };
  motto: string;
  email?: string;
  linkedIn?: string;
  gitHub?: string;
  cv?: string;
  employer?: string;
  employmentDates?: string;
};

export const profile: Profile = {
  name: "Gautam Malaviya",
  firstName: "Gautam",
  brand: "GAUTAM.DEV",
  title: "Full-Stack Developer",
  location: "Gujarat, India",
  years: "1.5+",
  slogan: { lead: "I turn requirements into", highlight: "reliable software." },
  motto: "Build. Debug. Optimise. Repeat.",
  email: "gautampatel.dev@gmail.com",
  linkedIn: "https://www.linkedin.com/in/gautam-malaviya-957bb924a/",
  gitHub: "https://github.com/Gautampatel917",
  cv: "/documents/Gautam-Malaviya-Resume.pdf",
  employer: "Encircle Technologies",
  employmentDates: "November 2025–Present",
};

export const intro = `I’m ${profile.firstName}. I build B2B SaaS platforms and content-driven applications. I work directly with clients to clarify what they need, then collaborate with my team to ship and improve the features I own.`;

export const professionalStrengths = [
  { id: "communication", title: "Client communication", description: "Explain technical trade-offs in plain language and keep clients informed as decisions change.", tone: "yellow" },
  { id: "requirements", title: "Requirement analysis", description: "Ask clarifying questions, turn client feedback into actionable requirements, and flag edge cases early.", tone: "pink" },
  { id: "collaboration", title: "Team collaboration", description: "Coordinate with designers and developers to resolve blockers and carry decisions through to implementation.", tone: "green" },
  { id: "problemSolving", title: "Problem-solving", description: "Trace production issues to their root cause and verify the fix against the original failure.", tone: "blue" },
  { id: "ownership", title: "Ownership", description: "Follow assigned features from the first discussion through implementation, testing, and delivery.", tone: "purple" },
] as const;

export const about = [
  "I'm a Full-Stack Developer based in Gujarat, India, with professional experience building and maintaining production web applications.",
  "My work spans frontend development, backend systems, API integrations, content management, databases and application deployment.",
  "I enjoy understanding how things work, exploring new technologies and finding better ways to solve technical challenges.",
  "For me, development isn't just about writing code. It's about building solutions that work reliably in the real world.",
];

export const experience = {
  description: "Developing and maintaining B2B SaaS platforms, enterprise websites and content-driven applications.",
  responsibilities: [
    "Developing reusable frontend components", "Implementing backend functionality",
    "Integrating third-party APIs", "Working with content management systems",
    "Implementing authentication and permission management", "Investigating production issues",
    "Improving application security", "Optimising website performance", "Implementing technical SEO",
    "Contributing to testing and database management", "Working with staging and production deployments",
    "Gathering requirements and discussing technical options with clients",
    "Coordinating with teams and taking ownership of assigned features",
  ],
  internship: {
    title: "Software Developer Intern",
    dates: "April 2025–October 2025",
    description: "Contributed to full-stack development, CMS integrations and responsive interfaces.",
  },
  education: "Bachelor of Computer Applications (BCA)",
  educationDates: "2023–2025",
  institution: "Saurashtra University · Kamani Science College, Gujarat",
};

export const basePath = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? "/Portfolio";
export const asset = (path: string) => `${basePath}${path}`;
export const siteUrl = (process.env.PORTFOLIO_SITE_URL ?? "https://gautampatel917.github.io/Portfolio").replace(/\/+$/, "");

export const contactLinks = [
  { label: "GitHub", icon: "github", href: profile.gitHub },
  { label: "LinkedIn", icon: "linkedin", href: profile.linkedIn },
  { label: "Email", icon: "email", href: profile.email && `mailto:${profile.email}` },
  { label: "Download CV", icon: "cv", href: profile.cv && asset(profile.cv) },
] as const;
