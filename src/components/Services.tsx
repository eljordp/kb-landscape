import { motion } from "framer-motion";
import { PROOF_POINTS, SERVICES } from "../data/content";

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-forest-900 text-cream pt-12 pb-24 md:pt-16 md:pb-36 grain overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-y-10 gap-x-0 md:gap-16">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-4 mb-8 text-[11px] tracking-normal lowercase text-cream/60">
              <span className="h-px w-10 bg-clay" />
              <span>what kb does</span>
            </div>
            <h2 className="font-serif font-light lowercase text-5xl md:text-7xl leading-none">
              plan it.<br />
              build it.<br />
              <span className="italic">keep it alive.</span>
            </h2>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-cream/15">
              {PROOF_POINTS.map((point) => (
                <div
                  key={point.label}
                  className="py-8 sm:px-6 sm:first:pl-0 sm:border-l sm:first:border-l-0 border-cream/15"
                >
                  <div className="font-serif text-5xl md:text-6xl leading-none text-clay-light">
                    {point.value}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-cream/65">
                    {point.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 space-y-8">
              {SERVICES.map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className="grid grid-cols-12 gap-y-5 gap-x-4 border-t border-cream/15 pt-8 md:gap-5"
                >
                  <div className="col-span-2 md:col-span-1 font-serif text-clay-light text-2xl leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="col-span-10 md:col-span-11">
                    <h3 className="font-serif text-3xl md:text-4xl leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-[16px] md:text-[17px] leading-relaxed text-cream/70">
                      {service.body}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
