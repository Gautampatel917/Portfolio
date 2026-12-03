type Profile = {
  name: string;
  firstName: string;
  brand: string;
  title: string;
  location: string;
  years: string;
  slogan: string;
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
  slogan: "I turn ideas into digital experiences.",
  motto: "Build. Debug. Optimise. Repeat.",
  email: "patelgautam123@outlook.com",
  linkedIn: "https://www.linkedin.com/in/gautam-malaviya-957bb924a",
  gitHub: "https://github.com/Gautampatel917",
};

export const intro = "I'm a Full-Stack Developer with professional experience building, integrating and improving production web applications. From modern frontend interfaces and backend systems to CMS integrations, technical SEO and application security, I enjoy solving real-world engineering challenges.";

export const about = [
  "I'm a Full-Stack Developer based in Gujarat, India, with professional experience building and maintaining production web applications.",
  "My work spans frontend development, backend systems, API integrations, content management, databases and application deployment.",
  "I enjoy understanding how things work, exploring new technologies and finding better ways to solve technical challenges.",
  "For me, development isn't just about writing code. It's about building solutions that work reliably in the real world.",
];

export const experience = {
  description: "Developing, maintaining and improving production web applications across multiple industries.",
  responsibilities: [
    "Developing reusable frontend components", "Implementing backend functionality",
    "Integrating third-party APIs", "Working with content management systems",
    "Implementing authentication and permission management", "Investigating production issues",
    "Improving application security", "Optimising website performance", "Implementing technical SEO",
    "Managing version control", "Working with staging and production deployments",
    "Collaborating with developers, designers and project managers",
  ],
  education: "Bachelor of Computer Applications (BCA)",
  educationDates: "2022–2025",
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
