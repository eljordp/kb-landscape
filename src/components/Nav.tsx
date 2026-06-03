import { useEffect, useState } from "react";
import { THEMES, type ThemeId } from "../data/themes";

const LINKS = [
  { label: "services", href: "#services" },
  { label: "work", href: "#gallery" },
  { label: "about", href: "#about" },
  { label: "process", href: "#process" },
];

type NavProps = {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
};

function ThemeSwitch({
  theme,
  onThemeChange,
  compact = false,
}: NavProps & { compact?: boolean }) {
  return (
    <div
      className={[
        "flex items-center border border-forest-900/15 bg-cream/60",
        compact ? "self-start" : "",
      ].join(" ")}
      aria-label="Site theme"
    >
      {THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onThemeChange(item.id)}
          aria-pressed={theme === item.id}
          aria-label={`${item.label} style`}
          className={[
            "inline-flex min-h-10 items-center gap-2 border-l border-forest-900/10 px-3 text-xs lowercase transition-colors first:border-l-0",
            theme === item.id
              ? "bg-forest-900 text-cream"
              : "text-forest-900 hover:bg-forest-900/5",
          ].join(" ")}
        >
          <span className="flex -space-x-1" aria-hidden>
            {item.swatches.map((color) => (
              <span
                key={color}
                className="h-3 w-3 rounded-full border border-cream/70"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

export function Nav({ theme, onThemeChange }: NavProps) {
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

        <nav className="hidden md:flex items-center gap-7">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm lowercase under-grow"
            >
              {l.label}
            </a>
          ))}
          <ThemeSwitch theme={theme} onThemeChange={onThemeChange} />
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
            <ThemeSwitch
              theme={theme}
              onThemeChange={onThemeChange}
              compact
            />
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
