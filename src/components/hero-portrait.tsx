"use client";

import type { PointerEvent } from "react";
import { MapPin } from "lucide-react";
import { HeroScene } from "./hero-scene";

export function HeroPortrait({ photo, name, location }: { photo: string; name: string; location: string }) {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty("--rx", `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`);
    frame.style.setProperty("--ry", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 14}deg`);
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  }

  return <div className="portrait-scene" onPointerMove={tilt} onPointerLeave={reset}>
    <div className="portrait-stage">
      <div className="portrait-grid" aria-hidden="true" />
      <div className="portrait-orbit" aria-hidden="true" />
      <HeroScene />
      <div className="portrait-frame">
        {/* Admin-managed portrait URL. The bundled photo also works offline. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={name} width={444} height={562} fetchPriority="high"
          onError={event => { if (!event.currentTarget.src.endsWith("/portrait.webp")) event.currentTarget.src = "/portrait.webp"; }} />
      </div>
      {location && <div className="portrait-location"><MapPin size={16} aria-hidden="true" />{location}</div>}
    </div>
  </div>;
}
