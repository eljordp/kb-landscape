import { motion } from "framer-motion";
import { PROCESS } from "../data/content";

type Chapter = { label: string; body: string; image: string };

function Block({
  chapter,
  reverse = false,
  index,
  hairlineTop,
}: {
  chapter: Chapter;
  reverse?: boolean;
  index: string;
  hairlineTop: boolean;
}) {
  return (
    <article className={hairlineTop ? "pt-20 md:pt-32 border-t border-cream/15" : "pt-4"}>
      <div className="grid grid-cols-12 gap-8 md:gap-14 items-start">
        {/* image side */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={[
            "col-span-12 md:col-span-5",
            reverse ? "md:order-2 md:col-start-8" : "md:order-1",
          ].join(" ")}
        >
          <div className="aspect-[4/5] overflow-hidden bg-forest-700">
            <img
              src={chapter.image}
              alt={chapter.label}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* body side */}
        <div
          className={[
            "col-span-12 md:col-span-6",
            reverse ? "md:order-1 md:col-start-1" : "md:order-2 md:col-start-7",
          ].join(" ")}
        >
          <div className="text-[10px] tracking-[0.32em] lowercase text-clay-light mb-6">
            chapter {index}
          </div>
          <h3 className="font-serif font-light tracking-tightest lowercase text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] mb-10">
            {chapter.label.toLowerCase()}
            <span className="italic">.</span>
          </h3>
          <p className="text-cream/80 text-[16px] md:text-[17px] leading-[1.75] tracking-tight max-w-prose">
            {chapter.body}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Process() {
  return (
    <section
      id="process"
      className="relative bg-forest-900 text-cream py-32 md:py-48 grain"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16">
        {/* section opener — no hairline above (rhythm break) */}
        <div className="grid grid-cols-12 gap-10 mb-28 md:mb-40">
          <div className="col-span-12 md:col-span-8">
            <div className="flex items-center gap-4 mb-10 text-[10px] tracking-[0.32em] lowercase text-cream/55">
              <span className="h-px w-10 bg-clay" />
              <span>how the work moves</span>
            </div>
            <h2 className="font-serif font-light tracking-tightest lowercase text-[clamp(2.75rem,8vw,7rem)] leading-[0.94]">
              design.<br />
              build.<br />
              <span className="italic">maintain.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:pt-6">
            <p className="text-cream/70 text-[15px] leading-[1.75] tracking-tight max-w-sm">
              Three chapters, each running into the next. Careful at the start,
              decisive in the build, and looked after for years afterward.
            </p>
          </div>
        </div>

        <div className="space-y-24 md:space-y-40">
          <Block chapter={PROCESS.design} index="i" hairlineTop={false} />
          <Block chapter={PROCESS.build} index="ii" reverse hairlineTop />
          <Block chapter={PROCESS.maintain} index="iii" hairlineTop />
        </div>
      </div>
    </section>
  );
}
