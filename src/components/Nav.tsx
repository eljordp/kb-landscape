import { useEffect, useState } from "react";

const LINKS = [
  { label: "services", href: "#services" },
  { label: "work", href: "#gallery" },
  { label: "about", href: "#about" },
  { label: "process", href: "#process" },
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
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-forest-900/15 py-4"
          : "bg-cream/88 backdrop-blur-md border-b border-forest-900/10 py-4",
      ].join(" ")}
    >
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 flex items-center justify-between text-forest-900">
        <a
          href="#top"
          className="font-serif text-2xl md:text-[28px] leading-none lowercase"
        >
          kb<span className="text-clay">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm lowercase under-grow"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center bg-forest-900 px-4 text-sm lowercase text-cream transition-colors hover:bg-forest-700"
          >
            contact
          </a>
        </nav>

        <button
          className="md:hidden text-sm lowercase"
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
                className="font-serif text-3xl lowercase"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="font-serif text-3xl lowercase"
            >
              contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
