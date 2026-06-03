import { SITE } from "../data/content";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-cream/70 py-12">
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col gap-4 text-sm lowercase md:flex-row md:items-center md:justify-between">
          <span className="font-serif italic text-cream text-base normal-case">
            kb landscape & fine gardening
          </span>
          <span>© {new Date().getFullYear()}</span>
          <a href={`mailto:${SITE.emails[0]}`} className="under-grow">
            {SITE.emails[0]}
          </a>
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
