import { about, contactLinks, experience, intro, professionalStrengths, profile } from "@/data/profile";
import { aiSkills } from "@/data/skills";
import { capabilities, challenges } from "@/data/work";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Download, GraduationCap, Mail, MapPin, Minus, Plus, Sparkles, Terminal } from "lucide-react";
import type { ReactNode } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { AvatarCard } from "./avatar-card";
import { CapabilityGrid } from "./capability-grid";
import { DeveloperAvatar, Doodle, StrengthIcon } from "./illustrations";
import { Toolbox } from "./toolbox";

const contactIcons = { github: SiGithub, linkedin: FaLinkedin, email: Mail, cv: Download };
const email = contactLinks.find((link) => link.icon === "email")?.href;
const cv = contactLinks.find((link) => link.icon === "cv")?.href;
const availableLinks = contactLinks.filter(({ href }) => href);

function ContactLinks({ compact = false }: { compact?: boolean }) {
  return <ul className={compact ? "social-links compact" : "social-links"}>
    {availableLinks.map(({ label, icon, href }) => {
      const Icon = contactIcons[icon];
      return <li key={icon}><a className={compact ? "icon-button" : "button"} href={href} download={icon === "cv" || undefined} aria-label={label} title={compact ? label : undefined}>
        <Icon size={18} aria-hidden="true" />{!compact && label}
      </a></li>;
    })}
  </ul>;
}

function SectionHeading({ label, children, description, doodle }: { label: string; children: ReactNode; description?: string; doodle: Parameters<typeof Doodle>[0]["kind"] }) {
  return <div className="section-heading reveal">
    <div><p className="eyebrow section-label"><span aria-hidden="true" />{label}</p><h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
    <Doodle kind={doodle} className="section-doodle" />
  </div>;
}

export function Hero() {
  return <section id="home" tabIndex={-1} className="shell hero">
    <div className="hero-grid">
      <div className="card introduction">
        <p className="eyebrow intro-kicker"><Terminal size={16} aria-hidden="true" />{profile.title}</p>
        <h1>{profile.slogan.lead} <span className="headline-highlight">{profile.slogan.highlight}</span></h1>
        <p className="intro-copy">{intro}</p>
        <div className="hero-actions">
          <a className="button tone-yellow" href="#work">View my work <ArrowUpRight size={19} aria-hidden="true" /></a>
          {cv ? <a className="button tone-green" href={cv} download>Download CV <Download size={17} aria-hidden="true" /></a>
            : <a className="button secondary" href="#contact">Get in touch <ArrowRight size={17} aria-hidden="true" /></a>}
        </div>
        <Doodle kind="spark" className="intro-spark" />
      </div>
      <AvatarCard name={profile.name} title={profile.title} />
      <aside className="card focus-card tone-blue">
        <p className="eyebrow"><span className="focus-dot" aria-hidden="true" />Current focus</p>
        <h2>Building better web applications.</h2>
        <p>Always learning.<br />Always improving.</p>
        <Doodle kind="laptop" className="focus-doodle" />
      </aside>
      <aside className="card speciality-card tone-yellow">
        <p className="eyebrow">Speciality</p>
        <h2>Full-Stack Web Engineering</h2>
        <a href="#skills" className="text-link">Explore skills <ArrowRight size={17} aria-hidden="true" /></a>
        <Doodle kind="bolt" className="speciality-doodle" />
      </aside>
      <div className="card years-card tone-green">
        <strong>{profile.years}</strong><p>Years of development<br className="desktop-break" /> experience</p>
        <ArrowDownRight className="years-arrow" size={36} strokeWidth={2} aria-hidden="true" />
      </div>
      <div className="card mindset-card tone-purple"><div><p className="eyebrow">My mindset</p><h2>Learn. Build. Improve. Repeat.</h2></div><Doodle kind="bulb" /></div>
      <div className="card online-card">
        <p className="eyebrow">{availableLinks.length ? "Find me online" : "Based in"}</p>
        {availableLinks.length ? <ContactLinks compact /> : <p className="hero-location"><MapPin size={19} aria-hidden="true" />{profile.location}</p>}
      </div>
    </div>
    <a href="#work" className="scroll-cue"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
  </section>;
}

function ProfessionalStrengths() {
  return <section className="card strengths-panel reveal" aria-labelledby="professional-strengths">
    <div>
      <h3 className="profile-panel-title" id="professional-strengths">Professional strengths</h3>
      <ul className="strengths-grid">
        {professionalStrengths.map(({ id, title, description, tone }) =>
          <li className={`tone-${tone}`} key={id}>
            <StrengthIcon kind={id} />
            <h4>{title}</h4>
            <p>{description}</p>
          </li>
        )}
      </ul>
    </div>
    <div className="strengths-art tone-blue">
      <DeveloperAvatar pose="video-call" label="Gautam speaking with a teammate on a laptop video call" />
    </div>
  </section>;
}

function AiSkills() {
  return <section className="card tone-purple ai-skills-panel reveal" aria-labelledby="ai-skills-title">
    <div className="ai-skills-heading">
      <h3 className="profile-panel-title" id="ai-skills-title">AI skills</h3>
      <p className="eyebrow ai-exploration-label">Hands-on exploration</p>
    </div>
    <p className="profile-panel-intro">Exploring local models, retrieval, and AI tool connections.</p>
    <ul className="ai-skills-grid">
      {aiSkills.map((skill) => <li key={skill.name}>
        <h4>{skill.name}</h4>
        <p>{skill.description}</p>
      </li>)}
    </ul>
  </section>;
}

export function Work() {
  return <section id="work" tabIndex={-1} className="shell page-section">
    <SectionHeading label="What I've built" doodle="rocket" description="Production applications, integrations, and the engineering problems behind them.">Things I&apos;ve built, integrated &amp; improved.</SectionHeading>
    <CapabilityGrid items={capabilities} />
    <AiSkills />
  </section>;
}

export function Challenges() {
  return <section id="challenges" tabIndex={-1} className="shell page-section">
    <SectionHeading label="Engineering challenges" doodle="bulb">Beyond writing code.</SectionHeading>
    <div className="challenge-grid">
      {challenges.map(({ id, title, challenge, approach, tone, visual }) => <details className={`card challenge-card tone-${tone}`} key={id}>
        <summary>
          <Doodle kind={visual} /><span>{title}</span>
          <Plus className="challenge-state challenge-plus" size={22} aria-hidden="true" />
          <Minus className="challenge-state challenge-minus" size={22} aria-hidden="true" />
        </summary>
        <div className="challenge-panel">
          <div className="challenge-content"><h3>Challenge</h3><p>{challenge}</p><h3>Contribution</h3><p>{approach}</p></div>
        </div>
      </details>)}
    </div>
    <ProfessionalStrengths />
  </section>;
}

export function Skills() {
  return <section id="skills" tabIndex={-1} className="shell page-section">
    <SectionHeading label="Technical skills" doodle="boxes">My developer toolbox.</SectionHeading>
    <Toolbox />
  </section>;
}

export function Experience() {
  return <section id="experience" tabIndex={-1} className="shell page-section">
    <SectionHeading label="Experience & education" doodle="rocket">My journey so far.</SectionHeading>
    <div className="timeline">
      <article className="card timeline-card reveal">
        <span className="timeline-icon tone-purple"><BriefcaseBusiness aria-hidden="true" /></span>
        <p className="eyebrow">Professional experience</p>
        <h3>{profile.title}</h3>
        {(profile.employer || profile.employmentDates) && <p>{[profile.employer, profile.employmentDates].filter(Boolean).join(" · ")}</p>}
        <p>{experience.description}</p>
        <ul className="responsibilities">{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className="card timeline-card tone-blue reveal">
        <span className="timeline-icon tone-purple"><BriefcaseBusiness aria-hidden="true" /></span>
        <p className="eyebrow">Internship</p>
        <h3>{experience.internship.title}</h3>
        <p>{[profile.employer, experience.internship.dates].filter(Boolean).join(" · ")}</p>
        <p>{experience.internship.description}</p>
      </article>
      <article className="card timeline-card tone-yellow reveal">
        <span className="timeline-icon tone-green"><GraduationCap aria-hidden="true" /></span>
        <p className="eyebrow">Education · {experience.educationDates}</p><h3>{experience.education}</h3>
        <p>{experience.institution}</p>
      </article>
    </div>
  </section>;
}

const aboutFacts = [
  { text: `Based in ${profile.location}`, Icon: MapPin, tone: "blue" },
  { text: "Bachelor of Computer Applications", Icon: GraduationCap, tone: "yellow" },
  { text: "Problem-solving mindset", Icon: Sparkles, tone: "pink" },
  { text: "Continuous learning", Icon: ArrowUpRight, tone: "green" },
  { text: "Passion for technology", Icon: Terminal, tone: "purple" },
];

export function About() {
  return <section id="about" aria-label="About me" tabIndex={-1} className="shell page-section">
    <SectionHeading label="About me" doodle="puzzle">A developer who enjoys solving problems.</SectionHeading>
    <div className="about-grid">
      <article className="card about-copy reveal">{about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
      <div className="card about-avatar tone-orange reveal"><DeveloperAvatar pose="coffee" /><p>{profile.motto}</p></div>
    </div>
    <ul className="about-facts">{aboutFacts.map(({ text, Icon, tone }) => <li className={`card tone-${tone}`} key={text}><Icon size={20} aria-hidden="true" />{text}</li>)}</ul>
  </section>;
}

export function Contact() {
  return <section id="contact" tabIndex={-1} className="shell page-section contact-section">
    <div className="card contact-card tone-pink">
      <div>
        <p className="eyebrow section-label"><span aria-hidden="true" />Contact</p>
        <h2>Have something in mind?<br /> Let&apos;s talk!</h2>
        <p>I&apos;m always interested in connecting with developers, exploring new opportunities and discussing interesting projects.</p>
        {email && <a className="button tone-yellow" href={email}>Say hello <ArrowUpRight size={18} aria-hidden="true" /></a>}
        {availableLinks.length ? <ContactLinks /> : <p className="contact-status"><Mail size={18} aria-hidden="true" />Contact details pending.</p>}
      </div>
      <div className="contact-art"><Doodle kind="spark" className="floating" /><DeveloperAvatar pose="mail" /></div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="shell site-footer">
    <a href="#home" className="brand footer-brand"><span className="brand-mark" aria-hidden="true">G.</span>{profile.brand}</a>
    <p>Designed with creativity. Built with code.</p>
    <span>{profile.location}</span>
  </footer>;
}
