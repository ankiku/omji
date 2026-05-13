"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#heritage", label: "Heritage Design" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-royal-gold/20 bg-ivory/75 py-3 shadow-[0_8px_40px_rgba(26,24,22,0.06)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="#home" className="group flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-royal-gold/50 bg-marble/80 text-sm font-semibold tracking-[0.2em] text-charcoal shadow-sm transition group-hover:border-royal-gold">
            OM
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-lg tracking-[0.28em] text-charcoal">
              OMJI
            </span>
            <span className="text-[10px] uppercase tracking-[0.45em] text-bronze">
              Construction
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-8 text-xs uppercase tracking-[0.22em] text-charcoal/80 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative py-1 transition hover:text-royal-gold after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-royal-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border border-royal-gold/30 p-2 text-charcoal lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-royal-gold/15 bg-ivory/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4 text-sm uppercase tracking-[0.2em]">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block py-3 text-charcoal/85 hover:text-royal-gold"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
