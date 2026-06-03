import { useEffect, useState } from "react";

const LINKS = [
  { label: "work", href: "#gallery" },
  { label: "about", href: "#about" },
  { label: "process", href: "#process" },
  { label: "contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-forest-900/15 py-5"
          : "bg-transparent py-7",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 flex items-center justify-between",
          scrolled ? "text-forest-900" : "text-cream",
        ].join(" ")}
      >
        <a
          href="#top"
          className="font-serif text-2xl md:text-[28px] leading-none tracking-tighter lowercase"
        >
          kb<span className="text-clay">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-12">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] tracking-tight lowercase under-grow"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-[13px] lowercase tracking-tight"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-forest-900/15 mt-5">
          <div className="px-6 py-8 flex flex-col gap-6 text-forest-900">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif text-3xl lowercase tracking-tighter"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
