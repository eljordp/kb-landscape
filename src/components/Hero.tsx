import { motion } from "framer-motion";
import { HERO_IMG, SITE } from "../data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[100vh] overflow-hidden bg-forest-900"
    >
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Tropical arboretum garden"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/55 via-forest-900/45 to-forest-900/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(19,32,26,0.55)_100%)]" />
      </div>

      {/* content */}
      <div className="relative z-10 min-h-[100vh] flex flex-col">
        <div className="flex-1 flex items-center">
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 pt-40 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="h-px w-12 bg-gold" />
                <span className="text-cream/90 text-[11px] uppercase tracking-[0.35em]">
                  Hawai‘i  ·  California  ·  Eastern NC
                </span>
              </div>

              <h1 className="font-serif font-light text-cream text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] tracking-tight">
                {SITE.name.split("&").map((part, i) => (
                  <span key={i} className="block">
                    {part.trim()}
                    {i === 0 && <span className="italic text-gold-light"> &</span>}
                  </span>
                ))}
              </h1>

              <p className="mt-10 text-cream/85 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                {SITE.tagline}. Design, build, and fine gardening
                for properties that earn their setting.
              </p>

              <div className="mt-12 flex flex-wrap gap-5">
                <a
                  href="#gallery"
                  className="px-8 py-4 bg-cream text-forest-900 text-[12px] uppercase tracking-widest hover:bg-gold-light transition-colors"
                >
                  View the Work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border border-cream/60 text-cream text-[12px] uppercase tracking-widest hover:bg-cream/10 transition-colors"
                >
                  Start a Consultation
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* bottom strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="border-t border-cream/15"
        >
          <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16 py-6 flex flex-wrap items-center justify-between gap-6 text-cream/80 text-[11px] uppercase tracking-[0.3em]">
            <span>Est. Practice — 20 yrs +</span>
            <span className="hidden md:block">
              Lead Designer · Kelly Brooks
            </span>
            <span>Design  ·  Build  ·  Maintain</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
