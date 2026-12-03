"use client";

import type { PointerEvent } from "react";
import { DeveloperAvatar, Doodle } from "./illustrations";

export function AvatarCard({ name, title }: { name: string; title: string }) {
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--avatar-x", `${(event.clientX - bounds.left - bounds.width / 2) / 18}px`);
    event.currentTarget.style.setProperty("--avatar-y", `${(event.clientY - bounds.top - bounds.height / 2) / 18}px`);
  }
  function reset(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--avatar-x");
    event.currentTarget.style.removeProperty("--avatar-y");
  }

  return <article className="card avatar-card tone-pink" onPointerMove={tilt} onPointerLeave={reset}>
    <Doodle kind="crown" className="avatar-crown floating" />
    <Doodle kind="spark" className="avatar-spark floating" />
    <div className="avatar-art"><DeveloperAvatar label="Original developer mascot waving behind a laptop" /></div>
    <span aria-hidden="true" className="avatar-sticker">Build. Debug. Repeat.</span>
    <div className="avatar-caption"><h2>{name}</h2><p>{title}</p></div>
  </article>;
}
