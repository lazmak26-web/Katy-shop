"use client";

import * as React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flower2, Heart, Sparkles } from "lucide-react";

gsap.registerPlugin(useGSAP);

// Fixed positions (no randomness at render) so server and client markup match.
const PETALS: { icon: "heart" | "flower" | "sparkle"; left: string; top: string; size: number; depth: number }[] = [
  { icon: "heart", left: "6%", top: "30%", size: 22, depth: 1.4 },
  { icon: "flower", left: "12%", top: "62%", size: 34, depth: 0.8 },
  { icon: "sparkle", left: "4%", top: "84%", size: 18, depth: 1.8 },
  { icon: "heart", left: "20%", top: "38%", size: 14, depth: 2.2 },
  { icon: "sparkle", left: "26%", top: "12%", size: 16, depth: 1.2 },
  { icon: "flower", left: "88%", top: "16%", size: 30, depth: 1 },
  { icon: "heart", left: "93%", top: "48%", size: 24, depth: 1.6 },
  { icon: "sparkle", left: "80%", top: "34%", size: 18, depth: 2 },
  { icon: "heart", left: "84%", top: "78%", size: 16, depth: 2.4 },
  { icon: "flower", left: "72%", top: "8%", size: 20, depth: 1.3 },
];

/** Soft hearts, flowers and sparkles drifting around the hero; they lean away from the mouse. */
export function FloatingPetals() {
  const root = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-petal]");
        gsap.from(items, { autoAlpha: 0, scale: 0, duration: 1, stagger: 0.07, ease: "back.out(2)", delay: 0.6 });
        items.forEach((el) => {
          const inner = el.firstElementChild as HTMLElement;
          gsap.to(inner, {
            y: gsap.utils.random(-26, 26),
            x: gsap.utils.random(-14, 14),
            rotation: gsap.utils.random(-25, 25),
            duration: gsap.utils.random(3, 6),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        if (!window.matchMedia("(pointer: fine)").matches) return;
        const movers = items.map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          depth: Number(el.dataset.depth),
        }));
        const onMove = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5;
          const dy = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(-dx * 30 * m.depth);
            m.y(-dy * 30 * m.depth);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {PETALS.map((p, i) => {
        const Icon = p.icon === "heart" ? Heart : p.icon === "flower" ? Flower2 : Sparkles;
        return (
          <span
            key={i}
            data-petal
            data-depth={p.depth}
            // On phones keep only the petals hugging the edges so they never cover the heading or the rail.
            className={`absolute ${parseFloat(p.left) > 8 && parseFloat(p.left) < 90 ? "hidden sm:block" : ""}`}
            style={{ left: p.left, top: p.top }}
          >
            <span className="block">
              <Icon
                style={{ width: p.size, height: p.size }}
                strokeWidth={1.4}
                className={p.icon === "heart" ? "fill-primary/25 text-primary/60" : p.icon === "flower" ? "text-primary/45" : "text-primary/55"}
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}

const HEART_SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.5 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.7 0 5.7 4 4.2 7.3C19.5 16.4 12 21 12 21z"/></svg>';

/** Little hearts pop out of an element (e.g. the add-to-bag button). */
export function heartBurst(from: HTMLElement | null) {
  if (!from || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = from.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  for (let i = 0; i < 9; i++) {
    const h = document.createElement("span");
    h.innerHTML = HEART_SVG;
    const size = gsap.utils.random(10, 18);
    Object.assign(h.style, {
      position: "fixed", left: `${cx - size / 2}px`, top: `${cy - size / 2}px`, width: `${size}px`, height: `${size}px`,
      color: "var(--primary)", pointerEvents: "none", zIndex: "70",
    });
    document.body.appendChild(h);
    const angle = (i / 9) * Math.PI * 2 + gsap.utils.random(-0.3, 0.3);
    const dist = gsap.utils.random(36, 70);
    gsap.timeline({ onComplete: () => h.remove() })
      .fromTo(h, { scale: 0, rotation: gsap.utils.random(-30, 30) }, { scale: 1, duration: 0.25, ease: "back.out(3)" }, 0)
      .to(h, { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 20, duration: 0.8, ease: "power2.out" }, 0)
      .to(h, { autoAlpha: 0, duration: 0.35 }, 0.5);
  }
}
