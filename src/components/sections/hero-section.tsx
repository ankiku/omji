"use client";

import { motion } from "framer-motion";
import { HeroCanvas } from "../hero/HeroCanvas";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-desert-cream"
    >
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ivory/90" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-xl"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-charcoal/55">
            Jaipur · Rajasthan
          </p>
          <h1 className="font-heading text-4xl leading-[1.08] text-charcoal sm:text-5xl lg:text-6xl">
            Heritage soul.
            <br />
            <span className="text-gradient-gold">Modern mastery.</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-sm leading-relaxed text-charcoal/70">
            OMJI Construction crafts cinematic residences, royal villas, and
            landmark hospitality — engineered for generations, finished like
            palace architecture reborn for today.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-charcoal px-8 py-3 text-xs uppercase tracking-[0.28em] text-ivory transition hover:bg-charcoal/90"
            >
              Private Consultation
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full border border-royal-gold/50 bg-ivory/40 px-8 py-3 text-xs uppercase tracking-[0.28em] text-charcoal backdrop-blur-md transition hover:border-royal-gold"
            >
              Signature Projects
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="pointer-events-auto mt-14 hidden w-72 flex-col gap-6 rounded-2xl glass-panel p-6 lg:mt-0 lg:flex"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-bronze">
              Atelier build volume
            </p>
            <p className="mt-2 font-heading text-2xl text-charcoal">2.4M+ sq.ft</p>
            <p className="mt-1 text-xs text-charcoal/60">
              Delivered across luxury residential, heritage hospitality, and
              precision commercial cores.
            </p>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-royal-gold/40 to-transparent" />
          <div className="flex items-center justify-between text-xs text-charcoal/65">
            <span className="uppercase tracking-[0.2em]">Since 1989</span>
            <span className="text-royal-gold">●</span>
            <span className="uppercase tracking-[0.2em]">Jaipur atelier</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
