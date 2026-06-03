const LINKS = [
  { label: "original", href: "/", theme: "garden" },
  { label: "coastal", href: "/concepts/coastal", theme: "coast" },
  { label: "estate", href: "/concepts/estate", theme: "estate" },
] as const;

type ConceptLinksProps = {
  current: "original" | "coastal" | "estate";
};

export function ConceptLinks({ current }: ConceptLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs lowercase">
      {LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={() => {
            window.localStorage.setItem("kb-theme", link.theme);
          }}
          aria-current={current === link.label ? "page" : undefined}
          className={[
            "inline-flex min-h-10 items-center border border-current px-4 transition-colors",
            current === link.label
              ? "bg-forest-900 text-cream"
              : "text-forest-900/70 hover:bg-forest-900 hover:text-cream",
          ].join(" ")}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
