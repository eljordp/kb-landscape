import { SITE } from "../data/content";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-cream/70 py-12">
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-[11px] tracking-[0.28em] lowercase">
          <span className="font-serif italic text-cream text-[13px] tracking-tight normal-case">
            kb landscape & fine gardening
          </span>
          <span>© {new Date().getFullYear()}</span>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="under-grow"
          >
            {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
