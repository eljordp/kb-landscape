import { motion } from "framer-motion";
import { ABOUT } from "../data/content";

export function About() {
  return (
    <section
      id="about"
      className="relative bg-cream text-forest-900 py-32 md:py-48"
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-10 md:gap-16">
          {/* LEFT — vertical sticky label */}
          <aside className="col-span-12 md:col-span-3">
            <div className="md:sticky md:top-32">
              {/* vertical title block on desktop */}
              <div className="hidden md:flex flex-col gap-10">
                <span className="text-[10px] tracking-[0.32em] lowercase text-forest-900/60">
                  / 02
                </span>
                <div className="font-serif font-light tracking-tightest lowercase text-[clamp(2.5rem,4.2vw,4rem)] leading-[0.95]">
                  about<br />
                  <span className="italic">kelly</span><br />
                  brooks
                </div>
                <div className="h-px w-16 bg-forest-900/40" />
                <div className="text-[10px] tracking-[0.32em] lowercase text-forest-900/60">
                  twenty-plus years<br />
                  <span className="text-forest-900/40">est. practice</span>
                </div>
              </div>

              {/* mobile heading */}
              <div className="md:hidden">
                <span className="text-[10px] tracking-[0.32em] lowercase text-forest-900/60">
                  / 02 — about
                </span>
                <div className="font-serif font-light tracking-tightest lowercase text-[clamp(2.75rem,9vw,4rem)] leading-[0.95] mt-6">
                  about <span className="italic">kelly</span> brooks
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT — body + small portrait */}
          <div className="col-span-12 md:col-span-9">
            <div className="md:grid md:grid-cols-12 md:gap-12">
              {/* portrait — small, top-right of body column */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-4 md:col-start-9 mb-10 md:mb-0 md:order-2"
              >
                <div className="aspect-[4/5] overflow-hidden bg-forest-800 max-w-[280px] md:max-w-none">
                  <img
                    src={ABOUT.founderImg}
                    alt="Kelly Brooks on site, Hawai‘i"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 text-[10px] tracking-[0.28em] lowercase text-forest-900/60">
                  on site / hawai‘i
                </div>
              </motion.div>

              {/* long-form essay body */}
              <div className="md:col-span-8 md:order-1">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                  className="font-serif font-light tracking-tight text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.3] text-forest-900 max-w-prose"
                >
                  A family practice — designing, building, and gardening
                  landscapes that look like they belong to the ground they sit on.
                </motion.p>

                <div className="mt-14 md:mt-20 space-y-9 text-forest-900/85 text-[16px] md:text-[17px] leading-[1.7] tracking-tight max-w-prose">
                  {ABOUT.paragraphs.map((p, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 + i * 0.1 }}
                    >
                      {p}
                    </motion.p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
