import { motion } from "framer-motion";
import { GALLERY } from "../data/content";

// Split images across asymmetric columns so it doesn't read like a card grid.
function aspectClass(aspect: string) {
  if (aspect === "landscape") return "aspect-[4/3]";
  if (aspect === "square") return "aspect-square";
  return "aspect-[3/4]";
}

export function Gallery() {
  return (
    <section
      id="gallery"
      className="relative bg-forest-900 text-cream py-28 md:py-40"
    >
      <div className="mx-auto w-full max-w-[1700px] px-6 md:px-16">
        {/* heading row */}
        <div className="grid grid-cols-12 gap-8 mb-20 md:mb-28">
          <div className="col-span-12 md:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light">
              02 / Selected Work
            </span>
            <h2 className="mt-6 font-serif text-5xl md:text-7xl leading-[1.02] font-light">
              The Gallery
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex md:items-end">
            <p className="text-cream/75 text-lg leading-relaxed max-w-md">
              A pull from our archive across Hawai‘i, the California coast,
              and North Carolina. Residential estates, gardens, water
              features, and a few projects we keep coming back to.
            </p>
          </div>
        </div>

        {/* mosaic — three columns, masonry-ish via CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 [column-fill:_balance]">
          {GALLERY.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.9,
                delay: (i % 6) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-6 md:mb-8 break-inside-avoid group"
            >
              <div
                className={[
                  "overflow-hidden bg-forest-800",
                  aspectClass(img.aspect),
                ].join(" ")}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.25em] text-cream/55">
                {img.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="font-serif italic text-2xl text-cream/80 max-w-xl">
            &ldquo;If you can dream it, we can build it.&rdquo;
          </p>
          <a
            href="#contact"
            className="self-start md:self-auto text-[11px] uppercase tracking-widest border border-cream/40 px-7 py-3 hover:bg-cream hover:text-forest-900 transition-colors"
          >
            Inquire About Your Property
          </a>
        </div>
      </div>
    </section>
  );
}
