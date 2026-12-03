import { Braces } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiAlpinedotjs, SiAstro, SiGooglechrome, SiClaude, SiCloudinary, SiCss, SiCursor,
  SiDaisyui, SiDigitalocean, SiDocker, SiEslint, SiExpress, SiGit, SiGithub, SiGraphql,
  SiHtml5, SiJavascript, SiLighthouse, SiLinux, SiMariadb, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiNpm, SiPayloadcms, SiPhp, SiPostgresql, SiPostman, SiPrestashop, SiReact,
  SiResend, SiShadcnui, SiSwiper, SiTailwindcss, SiTanstack, SiTypescript, SiVercel,
  SiVuedotjs, SiWordpress, SiZod, SiDrizzle, SiFirebase, SiGoogleanalytics, SiGooglesearchconsole,
  SiJest, SiJsonwebtokens, SiOllama, SiPrisma, SiRender, SiStoryblok, SiStripe, SiVitest,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const logos: Record<string, IconType> = {
  JavaScript: SiJavascript, TypeScript: SiTypescript, PHP: SiPhp, HTML5: SiHtml5, CSS3: SiCss,
  "React.js": SiReact, "Next.js": SiNextdotjs, "Vue.js": SiVuedotjs, Astro: SiAstro,
  "Tailwind CSS": SiTailwindcss, DaisyUI: SiDaisyui, "shadcn/ui": SiShadcnui,
  "TanStack Query": SiTanstack, "Alpine.js": SiAlpinedotjs, Swiper: SiSwiper,
  "Node.js": SiNodedotjs, "Express.js": SiExpress, GraphQL: SiGraphql, Zod: SiZod,
  MongoDB: SiMongodb, MySQL: SiMysql, PostgreSQL: SiPostgresql, MariaDB: SiMariadb,
  WordPress: SiWordpress, "Payload CMS": SiPayloadcms, PrestaShop: SiPrestashop,
  Docker: SiDocker, "Docker Compose": SiDocker, Linux: SiLinux, Vercel: SiVercel,
  DigitalOcean: SiDigitalocean, Lighthouse: SiLighthouse, Cloudinary: SiCloudinary, Resend: SiResend,
  Git: SiGit, GitHub: SiGithub, "GitHub CLI": SiGithub, Postman: SiPostman, "VS Code": VscVscode,
  Cursor: SiCursor, "Claude Code": SiClaude, "Chrome DevTools": SiGooglechrome, npm: SiNpm,
  "npm Audit": SiNpm, ESLint: SiEslint, JWT: SiJsonwebtokens, Prisma: SiPrisma, "Drizzle ORM": SiDrizzle,
  Storyblok: SiStoryblok, Stripe: SiStripe, Firebase: SiFirebase, Render: SiRender,
  "Google Analytics": SiGoogleanalytics, "Google Search Console": SiGooglesearchconsole,
  Vitest: SiVitest, Jest: SiJest, Ollama: SiOllama,
};

export function TechnologyBadge({ name, detail }: { name: string; detail?: string }) {
  const Logo = logos[name] ?? Braces;
  return <span className="technology-badge" title={detail ? `${name} · ${detail}` : name}>
    <Logo size={15} aria-hidden="true" />
    {name}
  </span>;
}
