import { motion } from "framer-motion";
import { ABOUT } from "../data/content";

export function About() {
  return (
    <section id="about" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16">
        {/* heading */}
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 md:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
              03 / About
            </span>
            <h2 className="mt-6 font-serif text-5xl md:text-7xl text-forest-900 leading-[1.02] font-light">
              Kelly Brooks
              <span className="block italic text-gold-dark text-3xl md:text-5xl mt-3">
                Lead designer, founder
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 md:gap-16">
          {/* portrait column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 md:col-span-5"
          >
            <div className="aspect-[4/5] overflow-hidden bg-forest-800">
              <img
                src={ABOUT.founderImg}
                alt="Kelly Brooks of KB Landscape"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-forest-800/60">
              <span className="h-px w-8 bg-gold" />
              <span>On site — Hawai‘i</span>
            </div>
          </motion.div>

          {/* copy column */}
          <div className="col-span-12 md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="font-serif text-3xl md:text-4xl text-forest-900 leading-snug font-light"
            >
              {ABOUT.intro}
            </motion.p>

            <div className="mt-12 space-y-7 text-forest-800/80 text-lg leading-relaxed max-w-2xl">
              {ABOUT.body.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.08 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* credentials */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8 border-t border-forest-900/15 pt-12">
              {ABOUT.credentials.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                >
                  <div className="text-[10px] uppercase tracking-[0.35em] text-gold-dark mb-3">
                    {c.label}
                  </div>
                  <div className="font-serif text-2xl text-forest-900 leading-snug">
                    {c.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
