"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Maharani Alka Singh",
    role: "Heritage estate patron",
    city: "Jaipur",
    quote:
      "OMJI orchestrated our villa like a palace production — sandstone poetry, engineering clarity, and artisans who understand jharokha light.",
    initials: "MA",
  },
  {
    name: "Vikram Rathore",
    role: "Hospitality developer",
    city: "Udaipur",
    quote:
      "They delivered our resort core ahead of monsoon with zero drama. The best construction company in Jaipur for serious hospitality scale.",
    initials: "VR",
  },
  {
    name: "Ananya Mehta",
    role: "Commercial lead",
    city: "Gurugram",
    quote:
      "Transparent pricing, BIM-led coordination, and a site culture that respects design intent. Luxury builders Rajasthan can learn from.",
    initials: "AM",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-desert-cream to-sandstone/35 py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(201,169,98,0.18),transparent_45%)]" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-center text-xs uppercase tracking-[0.45em] text-bronze">
          Testimonials
        </p>
        <h2 className="mt-4 text-center font-heading text-4xl text-charcoal lg:text-[2.75rem]">
          Trusted where reputation is generational.
        </h2>

        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl rounded-3xl glass-panel px-8 py-10 text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-royal-gold/40 bg-marble/80 font-heading text-lg text-charcoal">
                {t.initials}
              </div>
              <div className="flex justify-center gap-1 text-royal-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-6 font-body text-lg leading-relaxed text-charcoal/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 text-sm text-charcoal/60">
                <span className="font-heading text-base text-charcoal">
                  {t.name}
                </span>
                <br />
                <span className="text-xs uppercase tracking-[0.22em] text-bronze">
                  {t.role} · {t.city}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous testimonial"
              className="rounded-full border border-charcoal/10 bg-ivory/80 p-3 text-charcoal transition hover:border-royal-gold/50"
              onClick={() =>
                setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
              }
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-8 bg-royal-gold" : "w-2 bg-charcoal/20"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              className="rounded-full border border-charcoal/10 bg-ivory/80 p-3 text-charcoal transition hover:border-royal-gold/50"
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
