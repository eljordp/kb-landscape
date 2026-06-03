import { motion } from "framer-motion";
import { PROCESS } from "../data/content";

type Step = { title: string; body: string };

function Stage({
  index,
  label,
  steps,
}: {
  index: string;
  label: string;
  steps: Step[];
}) {
  return (
    <div className="grid grid-cols-12 gap-8 md:gap-12 py-20 md:py-28 border-t border-cream/15 first:border-t-0">
      <div className="col-span-12 md:col-span-4">
        <div className="md:sticky md:top-32">
          <div className="text-[11px] uppercase tracking-[0.35em] text-gold-light mb-5">
            {index}
          </div>
          <h3 className="font-serif text-5xl md:text-6xl font-light leading-[1.02]">
            {label}
          </h3>
        </div>
      </div>

      <div className="col-span-12 md:col-span-8 space-y-12">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
            className="grid grid-cols-12 gap-6 items-start"
          >
            <div className="col-span-2 md:col-span-1 text-gold-light font-serif text-2xl leading-none pt-1">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="col-span-10 md:col-span-11">
              <h4 className="font-serif text-2xl md:text-3xl text-cream leading-snug mb-3">
                {s.title}
              </h4>
              <p className="text-cream/70 text-lg leading-relaxed max-w-2xl">
                {s.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-forest-800 text-cream py-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 md:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light">
              04 / Our Process
            </span>
            <h2 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.02] font-light">
              Design.
              <span className="italic text-gold-light"> Build. </span>
              Maintain.
            </h2>
            <p className="mt-8 text-cream/75 text-lg leading-relaxed max-w-xl">
              Every project moves through the same three stages — careful at the
              start, decisive in the build, and looked after for years
              afterward.
            </p>
          </div>
        </div>

        <Stage index="Stage I" label="Design" steps={PROCESS.design} />
        <Stage index="Stage II" label="Build" steps={PROCESS.build} />
        <Stage index="Stage III" label="Maintain" steps={PROCESS.maintain} />
      </div>
    </section>
  );
}
