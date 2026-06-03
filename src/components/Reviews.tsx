import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { REVIEWS } from "../data/content";

export function Reviews() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setI((v) => (v + 1) % REVIEWS.length);
    }, 7800);
    return () => clearInterval(t);
  }, []);

  const r = REVIEWS[i];

  return (
    <section className="relative bg-forest-900 text-cream grain py-40 md:py-56 overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 md:px-16">
        {/* tiny eyebrow, off to the side */}
        <div className="mb-20 md:mb-28 flex items-center gap-4 text-[10px] tracking-[0.32em] lowercase text-cream/55">
          <span className="h-px w-10 bg-clay" />
          <span>word of mouth</span>
        </div>

        <div className="min-h-[280px] md:min-h-[360px] flex items-start">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[1300px]"
            >
              <blockquote className="font-serif font-light tracking-tighter text-[clamp(2rem,5.2vw,4.75rem)] leading-[1.05] text-cream">
                <span className="text-clay-light italic mr-1">&ldquo;</span>
                {r.quote}
                <span className="text-clay-light italic ml-1">&rdquo;</span>
              </blockquote>
              <figcaption className="mt-14 text-[11px] tracking-[0.3em] lowercase text-cream/55">
                {r.author}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* progress dots */}
        <div className="mt-20 md:mt-24 flex items-center gap-6">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show review ${idx + 1}`}
              className="group relative h-px w-16 bg-cream/20"
            >
              <span
                className={[
                  "absolute inset-y-0 left-0 bg-clay transition-all duration-700",
                  idx === i ? "w-full" : "w-0 group-hover:w-1/3",
                ].join(" ")}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
