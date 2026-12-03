import { BackgroundCanvas } from "@/components/illustrations";
import { Navbar } from "@/components/navigation";
import { PointerEffects } from "@/components/pointer-effects";
import { About, Challenges, Contact, Experience, Footer, Hero, Skills, Work } from "@/components/portfolio";
import { ScrollReveal } from "@/components/scroll-reveal";
import { profile, siteUrl } from "@/data/profile";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl ? `${siteUrl}/` : undefined,
  address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
  sameAs: [profile.gitHub, profile.linkedIn].filter(Boolean),
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    <a className="skip-link button" href="#main">Skip to content</a>
    <BackgroundCanvas />
    <PointerEffects />
    <ScrollReveal />
    <Navbar brand={profile.brand} />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Work />
      <Challenges />
      <Skills />
      <Experience />
      <About />
      <Contact />
    </main>
    <Footer />
  </>;
}
