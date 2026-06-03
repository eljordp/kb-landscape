import { motion } from "framer-motion";
import { REVIEWS } from "../data/content";

export function Reviews() {
  return (
    <section className="relative bg-cream py-28 md:py-40 overflow-hidden">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16">
        <div className="grid grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="col-span-12 md:col-span-4">
            <div className="md:sticky md:top-32">
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
                01 / Word of Mouth
              </span>
              <h2 className="mt-6 font-serif text-5xl md:text-6xl text-forest-900 leading-[1.05]">
                Twenty years.
                <br />
                <span className="italic text-gold-dark">Same answer.</span>
              </h2>
              <p className="mt-8 text-forest-800/70 max-w-sm leading-relaxed">
                Most of the work comes from people who lived with a KB landscape
                long enough to recommend one.
              </p>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8 space-y-12 md:space-y-16">
            {REVIEWS.map((r, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="border-l-2 border-gold pl-8 md:pl-12"
              >
                <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-forest-900 leading-[1.25] font-light">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-[11px] uppercase tracking-[0.3em] text-forest-800/60">
                  — {r.author}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
