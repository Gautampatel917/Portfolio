"use client";

import { useEffect } from "react";

export function PointerEffects() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const ripples = new Set<HTMLElement>();

    function onPress(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse" || !event.isPrimary || event.button !== 0) return;
      const dialog = event.target instanceof Element ? event.target.closest("dialog[open]") : null;
      const ripple = document.createElement("span");
      ripple.className = "pointer-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;

      if (dialog) {
        const bounds = dialog.getBoundingClientRect();
        ripple.classList.add("pointer-ripple-dialog");
        ripple.style.left = `${event.clientX - bounds.left - dialog.clientLeft + dialog.scrollLeft}px`;
        ripple.style.top = `${event.clientY - bounds.top - dialog.clientTop + dialog.scrollTop}px`;
      }
      (dialog ?? document.body).appendChild(ripple);
      ripples.add(ripple);

      const animation = ripple.animate([
        { scale: ".38", opacity: .85 },
        { scale: "1.6", opacity: 0 },
      ], { duration: 420, easing: "cubic-bezier(.18,.6,.3,1)" });

      function remove() {
        ripples.delete(ripple);
        ripple.remove();
      }
      void animation.finished.then(remove, remove);
    }

    function clearRipples() {
      ripples.forEach(ripple => ripple.remove());
      ripples.clear();
    }

    document.addEventListener("pointerdown", onPress, { passive: true });
    motion.addEventListener("change", clearRipples);
    return () => {
      document.removeEventListener("pointerdown", onPress);
      motion.removeEventListener("change", clearRipples);
      clearRipples();
    };
  }, []);

  return null;
}
