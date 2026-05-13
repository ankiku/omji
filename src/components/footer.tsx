import Link from "next/link";

const quick = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#heritage", label: "Heritage" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-royal-gold/20 bg-[#1a1816] text-ivory/80">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(201,169,98,0.08) 0 1px, transparent 1px 48px), repeating-linear-gradient(0deg, rgba(201,169,98,0.06) 0 1px, transparent 1px 48px)",
          }}
        />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold/40 text-xs tracking-[0.2em]">
              OM
            </span>
            <div>
              <p className="font-heading text-lg tracking-[0.28em]">OMJI</p>
              <p className="text-[10px] uppercase tracking-[0.45em] text-ivory/45">
                Construction
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            Premium construction company in Jaipur delivering luxury homes,
            heritage villas, hotels, and commercial landmarks across
            Rajasthan.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-royal-gold/80">
              Quick links
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {quick.map((q) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="text-ivory/65 transition hover:text-royal-gold"
                  >
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-royal-gold/80">
              Social
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.instagram.com/"
                  className="text-ivory/65 transition hover:text-royal-gold"
                  rel="noreferrer"
                  target="_blank"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/"
                  className="text-ivory/65 transition hover:text-royal-gold"
                  rel="noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="lg:col-span-3">
          <p className="text-[10px] uppercase tracking-[0.35em] text-royal-gold/80">
            Studio hours
          </p>
          <p className="mt-4 text-sm text-ivory/65">
            Mon–Sat · 10:00 – 19:00 IST
            <br />
            Private site visits by appointment.
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-6 text-center text-[10px] uppercase tracking-[0.35em] text-ivory/40">
        © {new Date().getFullYear()} OMJI Construction · Jaipur, Rajasthan
      </div>
    </footer>
  );
}
