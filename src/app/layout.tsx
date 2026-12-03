import type { Metadata } from "next";
import { asset, profile, siteUrl } from "@/data/profile";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";

const title = `${profile.name} — ${profile.title}`;
const description = "Explore Gautam Malaviya’s engineering work across full-stack development, CMS integrations, performance, security and production debugging.";

export const metadata: Metadata = {
  title,
  description,
  alternates: siteUrl ? { canonical: `${siteUrl}/` } : undefined,
  icons: { icon: asset("/illustrations/mark.svg") },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl ? `${siteUrl}/` : undefined,
    images: siteUrl ? [{ url: `${siteUrl}/illustrations/social.png`, width: 1200, height: 630, alt: "Gautam Malaviya — Full-Stack Developer" }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: siteUrl ? [`${siteUrl}/illustrations/social.png`] : undefined,
  },
};

const themeScript = `try { if (localStorage.getItem("portfolio-theme") === "dark") document.documentElement.dataset.theme = "dark"; } catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>{children}</body>
  </html>;
}
