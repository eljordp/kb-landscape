import { useEffect, useState } from "react";

const LINKS = [
  { label: "Work", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream/95 backdrop-blur border-b border-forest-900/10 py-4"
          : "bg-transparent py-6",
      ].join(" ")}
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12 flex items-center justify-between">
        <a
          href="#top"
          className="font-serif text-xl md:text-2xl text-forest-800 tracking-tight leading-none"
        >
          KB <span className="italic text-gold-dark">Landscape</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] uppercase tracking-widest text-forest-800 hover:text-gold-dark transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[13px] uppercase tracking-widest border border-forest-800 px-5 py-2.5 text-forest-800 hover:bg-forest-800 hover:text-cream transition-colors"
          >
            Begin a Project
          </a>
        </nav>

        <button
          className="md:hidden text-forest-800 text-sm uppercase tracking-widest"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-forest-900/10 mt-4">
          <div className="px-6 py-6 flex flex-col gap-5">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-widest text-forest-800"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-widest border border-forest-800 px-5 py-3 text-forest-800 text-center"
            >
              Begin a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
