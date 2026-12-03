"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useAnimate } from "motion/react-mini";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { DeveloperAvatar, Doodle } from "./illustrations";
import { TechnologyBadge } from "./technology";
import type { Capability } from "@/data/work";

export function CapabilityGrid({ items }: { items: Capability[] }) {
  const [dialog, animate] = useAnimate<HTMLDialogElement>();
  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<Capability>();

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!selected || !element || element.open) return;

    element.showModal();
    element.scrollTo({ top: 0, behavior: "instant" });
    close.current?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Create the entrance before the browser can paint the newly opened dialog.
    const entrance = animate(element, {
      opacity: [0, 1],
      transform: ["translateY(8px) scale(.99)", "none"],
    }, { duration: .2, ease: "easeOut" });
    return () => entrance.cancel();
  }, [animate, dialog, selected]);

  function open(item: Capability, trigger: HTMLButtonElement) {
    opener.current = trigger;
    setSelected(item);
  }

  function dismiss() {
    dialog.current?.close();
    setSelected(undefined);
    opener.current?.focus({ preventScroll: true });
  }

  return <>
    <ul className="capability-grid">
      {items.map((item, index) => <li key={item.id} className="reveal" style={{ "--reveal-offset": `${(index % 3) * 6}%` } as CSSProperties}>
        <article className={`card capability-card tone-${item.tone}`}>
          <span className="card-illustration"><Doodle kind={item.visual} /></span>
          <h3 className="capability-title">
            <button type="button" aria-haspopup="dialog" aria-describedby={`summary-${item.id}`} onClick={(event) => open(item, event.currentTarget)}>
              {item.title}<span className="card-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
            </button>
          </h3>
          <p className="capability-copy" id={`summary-${item.id}`}>{item.overview}</p>
          {item.exploration && <span className="exploration-tag">Hands-on exploration</span>}
        </article>
      </li>)}
    </ul>
    <dialog
      ref={dialog}
      className="capability-dialog"
      aria-labelledby="capability-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="dialog-panel">
        <div className="dialog-controls">
          <button type="button" className="icon-button dialog-close" aria-label="Close capability details" onClick={dismiss} ref={close}><X size={22} aria-hidden="true" /></button>
        </div>
        {selected && <>
          <div className={`dialog-heading tone-${selected.tone}`}>
            <div><p className="eyebrow">{selected.exploration ? "Hands-on exploration" : "Professional capability"}</p><h3 id="capability-title">{selected.title}</h3></div>
            <DeveloperAvatar pose={selected.visual} />
          </div>
          <div className="dialog-content">
            <p>{selected.overview}</p>
            <h4>Technical responsibilities</h4>
            <ul>{selected.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            <h4>Engineering challenge</h4><p>{selected.challenge}</p>
            <h4>{selected.exploration ? "Practical exploration" : "Implementation"}</h4><p>{selected.approach}</p>
            <h4>Technologies</h4>
            <div className="badge-list">{selected.tools.map((name) => <TechnologyBadge name={name} key={name} />)}</div>
          </div>
        </>}
      </div>
    </dialog>
  </>;
}
