"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Clock3,
  Gem,
  HardHat,
  BadgeIndianRupee,
  Cpu,
  Compass,
  Timer,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    title: "35+ Years Experience",
    icon: Clock3,
    text: "Generations of site intelligence across Jaipur and Rajasthan.",
  },
  {
    title: "Premium Materials",
    icon: Gem,
    text: "Certified stone, structural steel, and imported marble sourcing.",
  },
  {
    title: "Skilled Engineers",
    icon: HardHat,
    text: "Multi-disciplinary teams for complex luxury envelopes.",
  },
  {
    title: "Transparent Pricing",
    icon: BadgeIndianRupee,
    text: "Line-item clarity, milestone billing, and audit-friendly reporting.",
  },
  {
    title: "Modern Technology",
    icon: Cpu,
    text: "BIM coordination, drone surveys, and thermal comfort modeling.",
  },
  {
    title: "Vastu-Friendly Planning",
    icon: Compass,
    text: "Respectful integration of traditional planning with contemporary life.",
  },
  {
    title: "On-Time Delivery",
    icon: Timer,
    text: "Critical path governance for hospitality and commercial handovers.",
  },
];

export function WhySection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-card", {
        opacity: 0,
        y: 28,
        duration: 0.95,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-ivory py-28 lg:py-36"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.45em] text-bronze">
            Why OMJI
          </p>
          <h2
            id="why-heading"
            className="mt-4 font-heading text-4xl text-charcoal lg:text-[2.75rem]"
          >
            Corporate discipline with palace-level care.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="why-card rounded-2xl border border-royal-gold/20 bg-gradient-to-br from-marble to-desert-cream/60 p-6 shadow-[0_14px_50px_rgba(26,24,22,0.05)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-royal-gold/35 bg-ivory/80 text-royal-gold">
                <r.icon size={22} strokeWidth={1.2} />
              </div>
              <h3 className="mt-5 font-heading text-lg text-charcoal">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/68">
                {r.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
