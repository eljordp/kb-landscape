import { SITE } from "../data/content";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-cream/70 py-16">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 md:col-span-6">
            <div className="font-serif text-3xl text-cream font-light">
              KB <span className="italic text-gold-light">Landscape</span> &{" "}
              <span className="italic text-gold-light">Fine Gardening</span>
            </div>
            <p className="mt-3 text-sm">
              Design, build, and maintain — Hawai‘i, California, Eastern NC.
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 flex md:justify-end gap-10 text-[11px] uppercase tracking-[0.3em]">
            <a href="#gallery" className="hover:text-gold-light">
              Work
            </a>
            <a href="#about" className="hover:text-gold-light">
              About
            </a>
            <a href="#process" className="hover:text-gold-light">
              Process
            </a>
            <a href="#contact" className="hover:text-gold-light">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/15 flex flex-col md:flex-row md:justify-between gap-4 text-xs text-cream/50">
          <span>© {new Date().getFullYear()} {SITE.name}.</span>
          <span>
            Lead designer · Kelly Brooks  ·  {SITE.emails[0]}
          </span>
        </div>
      </div>
    </footer>
  );
}
