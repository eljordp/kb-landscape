import { motion } from "framer-motion";
import { GALLERY, type GalleryItem } from "../data/content";

function Plate({
  item,
  delay = 0,
  className = "",
}: {
  item: GalleryItem;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={["group", className].join(" ")}
    >
      <div className="overflow-hidden bg-forest-800 w-full h-full">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="mt-4 flex flex-col gap-1 text-cream/70 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <span className="font-serif italic text-[15px] text-cream/85">
          {item.project}
        </span>
        <span className="text-xs lowercase whitespace-nowrap">
          {item.location} · {item.year}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function Gallery() {
  // Hand-picked asymmetric layout. 14 items split across 4 rhythm blocks.
  const [a, b, c, d, e, f, g, h, i, j, k, l, m, n] = GALLERY;

  return (
    <section
      id="gallery"
      className="relative bg-forest-900 text-cream py-32 md:py-48"
    >
      {/* heading band */}
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-y-8 gap-x-0 mb-24 md:gap-8 md:mb-32">
          <div className="col-span-12 md:col-span-7">
            <div className="flex items-center gap-4 mb-10 text-[11px] tracking-normal lowercase text-cream/55">
              <span className="h-px w-10 bg-clay" />
              <span>selected work</span>
            </div>
            <h2 className="font-serif font-light lowercase text-5xl md:text-7xl lg:text-8xl leading-none">
              the<br />
              <span className="italic">archive.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6">
            <p className="text-cream/70 text-[15px] leading-relaxed max-w-sm">
              Residential estates, gardens, water features, and a few projects
              we keep coming back to across Hawaii, the California coast,
              and the North Carolina shoreline.
            </p>
          </div>
        </div>
      </div>

      {/* BLOCK 1 - large landscape left, two stacked right */}
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 mb-24 md:mb-36">
        <div className="grid grid-cols-12 gap-y-6 gap-x-2 md:gap-10">
          <Plate item={a} className="col-span-12 md:col-span-8 aspect-[16/10]" />
          <div className="col-span-12 md:col-span-4 grid grid-rows-2 gap-y-6 gap-x-0 md:gap-10">
            <Plate item={b} delay={0.1} className="aspect-[4/5] row-span-1" />
            <Plate item={c} delay={0.15} className="aspect-[5/4] row-span-1" />
          </div>
        </div>
      </div>

      {/* BLOCK 2 - three uneven */}
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 mb-24 md:mb-36">
        <div className="grid grid-cols-12 gap-y-6 gap-x-2 md:gap-10">
          <Plate item={d} className="col-span-12 md:col-span-3 md:col-start-1 aspect-[3/4]" />
          <Plate item={e} delay={0.08} className="col-span-12 md:col-span-4 md:col-start-5 aspect-square md:mt-32" />
          <Plate item={f} delay={0.16} className="col-span-12 md:col-span-4 md:col-start-9 aspect-[4/3]" />
        </div>
      </div>

      {/* TYPOGRAPHIC INTERLUDE */}
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16 my-28 md:my-44">
        <div className="border-t border-cream/15 pt-16 md:pt-20">
          <p className="font-serif italic font-light text-3xl md:text-5xl leading-tight text-cream/90 max-w-4xl">
            The constant is not a style. It is planting that belongs to the
            site, careful water planning, and enough maintenance discipline for
            the landscape to keep improving after installation.
          </p>
        </div>
      </div>

      {/* BLOCK 3 - portrait offset + landscape */}
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 mb-24 md:mb-36">
        <div className="grid grid-cols-12 gap-y-6 gap-x-2 md:gap-10">
          <Plate item={g} className="col-span-12 md:col-span-5 md:col-start-1 aspect-[3/4]" />
          <Plate item={h} delay={0.1} className="col-span-12 md:col-span-6 md:col-start-7 md:mt-40 aspect-[4/5]" />
        </div>
      </div>

      {/* BLOCK 4 - final mosaic */}
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-y-6 gap-x-2 md:gap-10">
          <Plate item={i} className="col-span-6 md:col-span-3 aspect-square" />
          <Plate item={j} delay={0.06} className="col-span-6 md:col-span-3 aspect-[3/4]" />
          <Plate item={k} delay={0.12} className="col-span-12 md:col-span-6 aspect-[4/3]" />
          <Plate item={l} delay={0.18} className="col-span-12 md:col-span-4 aspect-[3/4]" />
          <Plate item={m} delay={0.22} className="col-span-12 md:col-span-4 aspect-square md:mt-20" />
          <Plate item={n} delay={0.28} className="col-span-12 md:col-span-4 aspect-[5/4]" />
        </div>
      </div>
    </section>
  );
}
