"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  Castle,
  Factory,
  Hotel,
  Layers,
  PenTool,
  Sofa,
  Hammer,
  Palette,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Luxury Home Construction",
    icon: Building2,
    copy: "Bespoke residences with palace-grade envelopes and modern systems.",
  },
  {
    title: "Heritage Villa Construction",
    icon: Castle,
    copy: "Rajputana silhouettes, courtyards, and jharokha-led luxury living.",
  },
  {
    title: "Commercial Buildings",
    icon: Layers,
    copy: "Corporate towers and retail precincts engineered for endurance.",
  },
  {
    title: "Hotels & Resorts",
    icon: Hotel,
    copy: "Hospitality landmarks with cinematic arrival sequences.",
  },
  {
    title: "Industrial Construction",
    icon: Factory,
    copy: "High-bay logistics, process plants, and mission-critical infrastructure.",
  },
  {
    title: "Turnkey Projects",
    icon: Hammer,
    copy: "Single-contract delivery from concept handover to keys.",
  },
  {
    title: "Architecture Planning",
    icon: PenTool,
    copy: "Atelier planning with heritage grammar and future-ready cores.",
  },
  {
    title: "Interior Design",
    icon: Sofa,
    copy: "Marble, brass, and timber narratives curated for each lineage.",
  },
  {
    title: "Renovation & Restoration",
    icon: Palette,
    copy: "Sensitive restoration of havelis, forts, and legacy properties.",
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="services"
      className="relative bg-gradient-to-b from-ivory to-desert-cream py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.45em] text-bronze">
            Services
          </p>
          <h2 className="mt-4 font-heading text-4xl text-charcoal lg:text-[2.75rem]">
            A single atelier for architecture, build, and interiors.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((s) => (
            <motion.article
              key={s.title}
              whileHover={{ y: -6, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              className="service-card group relative overflow-hidden rounded-2xl border border-royal-gold/30 bg-[linear-gradient(145deg,rgba(250,246,239,0.92),rgba(216,196,168,0.35))] p-7 shadow-[0_18px_60px_rgba(26,24,22,0.07)]"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(201,169,98,0.22),transparent_55%)]" />
              </div>
              <s.icon
                className="relative z-10 mb-5 h-8 w-8 text-royal-gold"
                strokeWidth={1.25}
              />
              <h3 className="relative z-10 font-heading text-xl text-charcoal">
                {s.title}
              </h3>
              <p className="relative z-10 mt-3 text-sm leading-relaxed text-charcoal/68">
                {s.copy}
              </p>
              <div className="relative z-10 mt-6 h-px w-12 bg-royal-gold/50 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
