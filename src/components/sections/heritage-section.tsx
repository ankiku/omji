"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motifs = [
  {
    title: "Jharokha rhythm",
    copy: "Layered overhangs, brass filigree, and privacy calibrated for desert light.",
  },
  {
    title: "Palace arches",
    copy: "Mughal geometry meets Rajput massing in controlled spans and marble soffits.",
  },
  {
    title: "Courtyard living",
    copy: "Temperature-modulated courts with reflective pools and cross-ventilated galleries.",
  },
  {
    title: "Haveli borders",
    copy: "Carved sandstone friezes abstracted into contemporary relief panels.",
  },
];

export function HeritageSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".heritage-card", {
        opacity: 0,
        y: 36,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="heritage"
      className="relative overflow-hidden bg-desert-cream py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 pattern-royal opacity-80" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-bronze">
            Heritage design
          </p>
          <h2 className="mt-4 font-heading text-4xl text-charcoal lg:text-[2.75rem]">
            Rajputana language, distilled for contemporary estates.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            Inspired by Amber Fort, City Palace Jaipur, Hawa Mahal, and the
            great luxury heritage hotels of Rajasthan — OMJI translates royal
            motifs into calm, modern silhouettes. We choreograph sandstone
            depth, marble calm, and brass warmth without pastiche.
          </p>

          <div className="mt-10 rounded-3xl border border-royal-gold/25 bg-ivory/70 p-6 shadow-[0_20px_80px_rgba(58,42,28,0.08)] backdrop-blur-md">
            <svg
              viewBox="0 0 400 260"
              className="h-auto w-full text-charcoal/25"
              aria-hidden
            >
              <defs>
                <linearGradient id="bp" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c9a962" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#6b5344" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <rect
                x="24"
                y="24"
                width="352"
                height="212"
                fill="none"
                stroke="url(#bp)"
                strokeWidth="1.2"
                className="animate-line-draw"
              />
              <path
                d="M60 200 V80 H200 V200 H340 V120"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="animate-line-draw"
                style={{ animationDelay: "0.4s" }}
              />
              <path
                d="M120 200 V140 H280 V200"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                opacity="0.5"
                className="animate-line-draw"
                style={{ animationDelay: "0.8s" }}
              />
              <circle
                cx="200"
                cy="92"
                r="36"
                fill="none"
                stroke="url(#bp)"
                strokeWidth="1"
                className="animate-line-draw"
                style={{ animationDelay: "1.1s" }}
              />
            </svg>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.35em] text-bronze">
              Courtyard axis study · OMJI atelier
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          {motifs.map((m, i) => (
            <motion.div
              key={m.title}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5 }}
              className="heritage-card rounded-2xl border border-royal-gold/25 bg-marble/70 p-6 shadow-[0_16px_50px_rgba(26,24,22,0.06)]"
            >
              <span className="text-xs font-heading text-royal-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-heading text-xl text-charcoal">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {m.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
