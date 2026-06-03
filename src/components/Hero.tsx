import { motion } from "framer-motion";
import { HERO_IMG } from "../data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full bg-cream text-forest-900 overflow-hidden"
    >
      {/* mobile: photo first, copy below. desktop: split 40/60 */}
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT — copy panel */}
        <div className="relative lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between px-6 md:px-12 lg:px-16 pt-32 lg:pt-44 pb-16 lg:pb-20">
          {/* top label row */}
          <div className="flex items-start gap-4 mb-12 lg:mb-0">
            <span className="text-[10px] tracking-[0.32em] lowercase text-forest-900/70">
              est. practice — twenty-plus years
            </span>
          </div>

          {/* center stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:my-auto lg:py-20"
          >
            <h1 className="font-serif font-light tracking-tightest lowercase text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.94] text-forest-900">
              landscape<br />
              design,<br />
              <span className="italic font-normal">fine</span> gardening.
            </h1>

            <p className="mt-12 max-w-md text-forest-900/75 text-[15px] md:text-base leading-[1.65] tracking-tight">
              A family practice led by Kelly Brooks. Designed, built, and
              maintained across the Hawaiian Islands, the California coast,
              and Eastern North Carolina.
            </p>
          </motion.div>

          {/* bottom rail — replaces hero buttons */}
          <div className="mt-16 lg:mt-0 flex flex-col gap-5">
            <div className="hairline bg-forest-900" />
            <div className="flex flex-wrap justify-between items-baseline gap-x-10 gap-y-3 text-[11px] tracking-[0.28em] lowercase text-forest-900/70">
              <span>kelly brooks</span>
              <span>hawai‘i · california · e. nc</span>
              <span className="hidden md:inline">design / build / maintain</span>
            </div>
          </div>
        </div>

        {/* RIGHT — full-bleed photo */}
        <div className="relative lg:col-span-7 order-1 lg:order-2 min-h-[55vh] lg:min-h-screen">
          <img
            src={HERO_IMG}
            alt="Arboretum garden, Hawai‘i"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          {/* subtle bottom-corner caption */}
          <div className="absolute bottom-6 right-6 md:bottom-8 md:right-10 z-10 text-cream/90 text-[10px] tracking-[0.3em] lowercase mix-blend-difference">
            arboretum garden / 2023
          </div>
          {/* vertical edge accent — leftmost edge of photo on desktop */}
          <div className="hidden lg:block absolute top-44 -left-px h-44 w-px bg-forest-900/30" />
        </div>
      </div>
    </section>
  );
}
