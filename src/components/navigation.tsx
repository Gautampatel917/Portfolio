"use client";

import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const navigation = [
  ["home", "Home"], ["work", "Work"], ["skills", "Skills"],
  ["experience", "Experience"], ["about", "About"], ["contact", "Contact"],
];

const compactMenuQuery = "(max-width: 950px)";

function subscribeToCompactMenu(update: () => void) {
  const media = window.matchMedia(compactMenuQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function hasCompactMenu() {
  return window.matchMedia(compactMenuQuery).matches;
}

export function Navbar({ brand }: { brand: string }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const compact = useSyncExternalStore(subscribeToCompactMenu, hasCompactMenu, () => false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  const scrollFrame = useRef(0);

  useEffect(() => {
    let pending = 0;
    const update = () => {
      const sections = Array.from(document.querySelectorAll("main > section[id]"));
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= 160);
      const endOfPage = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const id = endOfPage ? "contact" : current?.id ?? "home";
      setActive(id === "challenges" ? "work" : id);
      setScrolled(window.scrollY > 580);
      pending = 0;
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    const interrupt = () => cancelAnimationFrame(scrollFrame.current);
    const keyboardInterrupt = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) interrupt();
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("popstate", interrupt);
    window.addEventListener("hashchange", interrupt);
    window.addEventListener("keydown", keyboardInterrupt);
    return () => {
      cancelAnimationFrame(pending);
      interrupt();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("popstate", interrupt);
      window.removeEventListener("hashchange", interrupt);
      window.removeEventListener("keydown", keyboardInterrupt);
    };
  }, []);

  useEffect(() => {
    if (!open || !compact) return;
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        if (menu.current?.contains(document.activeElement)) menuButton.current?.focus({ preventScroll: true });
        setOpen(false);
      }
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [compact, open]);

  function follow(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    cancelAnimationFrame(scrollFrame.current);
    setActive(id);
    setOpen(false);
    target.focus({ preventScroll: true });
    const hash = `#${id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);

    const root = document.documentElement;
    const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const start = window.scrollY;
    const maximum = root.scrollHeight - window.innerHeight;
    const end = Math.max(0, Math.min(maximum, start + target.getBoundingClientRect().top - inset));
    const distance = end - start;
    if (Math.abs(distance) < 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: end, behavior: "instant" });
      return;
    }

    const duration = Math.min(1750, 540 + Math.sqrt(Math.abs(distance)) * 16);
    const brakeAt = 0.58;
    const cruiseSpeed = 2 / (1 + brakeAt);
    const began = performance.now();
    function advance(now: number) {
      const progress = Math.min(1, (now - began) / duration);
      // Keep the speed continuous at the start of braking and bring it to zero at the destination.
      const eased = progress < brakeAt
        ? cruiseSpeed * progress
        : 1 - cruiseSpeed * (1 - progress) ** 2 / (2 * (1 - brakeAt));
      window.scrollTo({ top: start + distance * eased, behavior: "instant" });
      if (progress < 1) scrollFrame.current = requestAnimationFrame(advance);
    }
    scrollFrame.current = requestAnimationFrame(advance);
  }

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch {}
  }

  return <>
    <header className="site-nav shell" ref={header}>
      <a href="#home" className="brand" onClick={(event) => follow(event, "home")}>
        <span className="brand-mark" aria-hidden="true">G.</span><span>{brand}</span>
      </a>
      <nav ref={menu} id="main-navigation" aria-label="Main navigation" className="nav-links" data-open={open} inert={compact && !open}>
        {navigation.map(([id, label]) => <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined} onClick={(event) => follow(event, id)}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-button theme-button" type="button" onClick={toggleTheme}>
          <span className="theme-moon"><Moon size={18} aria-hidden="true" /><span className="sr-only">Switch to dark theme</span></span>
          <span className="theme-sun"><Sun size={18} aria-hidden="true" /><span className="sr-only">Switch to light theme</span></span>
        </button>
        <a className="button tone-pink nav-cta" href="#contact" onClick={(event) => follow(event, "contact")}>Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button className="icon-button menu-button" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)} ref={menuButton}>
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
    </header>
    {scrolled && <a href="#home" className="icon-button back-to-top" onClick={(event) => follow(event, "home")} aria-label="Scroll to top"><ArrowUp size={21} aria-hidden="true" /></a>}
  </>;
}
