"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const supportsViewAnimations = CSS.supports("(animation-timeline: view()) and (animation-range: entry 0% entry 58%)");
    if (supportsViewAnimations || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    document.querySelectorAll("#main .reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
