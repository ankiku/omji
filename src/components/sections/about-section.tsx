"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Counter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const spring = useSpring(0, { stiffness: 60, damping: 28 });
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, spring, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

const milestones = [
  { year: "1989", text: "Founded as a precision civil atelier in Jaipur." },
  { year: "1998", text: "First heritage-adaptive commercial landmark delivered." },
  { year: "2008", text: "Hospitality & resort division established." },
  { year: "2018", text: "Signature luxury villa collection launched." },
  { year: "Today", text: "Full-stack architecture, interiors, and turnkey estates." },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 48,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
        },
      });
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.4,
          ease: "power2.inOut",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 40%",
            scrub: 1,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-ivory py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 sketch-lines opacity-70" />
      <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-sunset/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="about-reveal lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.45em] text-bronze">
            About OMJI
          </p>
          <h2 className="mt-4 font-heading text-4xl text-charcoal lg:text-[2.75rem]">
            Jaipur&apos;s quiet standard for luxury construction.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            OMJI Construction is a premium construction company in Jaipur,
            Rajasthan — trusted by families, hoteliers, and industrial leaders
            for{" "}
            <span className="text-charcoal">
              luxury homes, heritage villas, and landmark commercial cores
            </span>
            . We engineer with discipline, design with Rajputana reverence, and
            deliver with transparent stewardship.
          </p>
        </div>

        <div className="about-reveal grid gap-6 sm:grid-cols-3 lg:col-span-7">
          {[
            { label: "Years of mastery", value: 35, suffix: "+" },
            { label: "Engineers & artisans", value: 180, suffix: "+" },
            { label: "Landmarks delivered", value: 420, suffix: "+" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-royal-gold/25 bg-marble/60 p-6 shadow-[0_16px_60px_rgba(58,42,28,0.06)]"
            >
              <p className="font-heading text-4xl text-charcoal lg:text-5xl">
                <Counter value={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.22em] text-bronze">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="about-reveal lg:col-span-12">
          <div className="relative rounded-3xl border border-royal-gold/20 bg-desert-cream/50 p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1px_1fr] lg:gap-16">
              <div
                ref={lineRef}
                className="hidden h-full min-h-[320px] w-px origin-top bg-gradient-to-b from-royal-gold via-terracotta/40 to-transparent lg:block"
              />
              <div className="space-y-10">
                {milestones.map((m) => (
                  <div
                    key={m.year}
                    className="grid gap-3 border-l border-royal-gold/25 pl-6 lg:border-l-0 lg:pl-0"
                  >
                    <span className="font-heading text-lg text-royal-gold">
                      {m.year}
                    </span>
                    <p className="max-w-2xl text-sm leading-relaxed text-charcoal/75">
                      {m.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
