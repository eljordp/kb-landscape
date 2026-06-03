import { motion } from "framer-motion";
import { HERO_IMG, SITE } from "../data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full bg-cream text-forest-900 overflow-hidden pt-16 md:pt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[66vh]">
        <div className="relative lg:col-span-5 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-10 md:py-12 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:my-auto"
          >
            <div className="mb-6 flex items-center gap-4 text-[11px] tracking-normal lowercase text-forest-900/65">
              <span className="h-px w-10 bg-clay" />
              <span>{SITE.name}</span>
            </div>

            <h1 className="font-serif font-light lowercase text-5xl md:text-6xl leading-none text-forest-900">
              landscape<br />
              design,<br />
              <span className="italic font-normal">fine</span> gardening.
            </h1>

            <p className="mt-7 max-w-md text-forest-900/75 text-[16px] md:text-[17px] leading-relaxed">
              A family practice led by Kelly Brooks, designing, building, and
              maintaining landscapes across Hawaii, the California coast, and
              Eastern North Carolina.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center bg-forest-900 px-6 text-sm text-cream transition-colors hover:bg-forest-700"
              >
                Start a consultation
              </a>
              <a
                href="#gallery"
                className="inline-flex min-h-12 items-center justify-center border border-forest-900/25 px-6 text-sm text-forest-900 transition-colors hover:border-forest-900"
              >
                View the work
              </a>
            </div>
          </motion.div>

        </div>

        <div className="relative min-h-[24vh] lg:col-span-7 lg:min-h-[66vh]">
          <img
            src={HERO_IMG}
            alt="Arboretum garden planting by KB Landscape"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-forest-950/10" />
          <div className="absolute bottom-6 right-6 md:bottom-8 md:right-10 z-10 text-cream text-xs lowercase">
            arboretum garden
          </div>
          <div className="hidden lg:block absolute top-44 -left-px h-44 w-px bg-forest-900/30" />
        </div>
      </div>
    </section>
  );
}
