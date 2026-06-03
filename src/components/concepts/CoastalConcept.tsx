import { ConceptLinks } from "./ConceptLinks";
import { ABOUT, GALLERY, PROCESS, SERVICES, SITE } from "../../data/content";

const coastalImages = [
  GALLERY[2],
  GALLERY[7],
  GALLERY[8],
  GALLERY[9],
  GALLERY[13],
];

const serviceImages = [GALLERY[2], GALLERY[3], GALLERY[9]];

export function CoastalConcept() {
  return (
    <div className="bg-cream text-forest-900">
      <section
        id="top"
        className="mx-auto w-full max-w-[1700px] px-6 pb-16 pt-32 md:px-12 lg:px-16"
      >
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-xs lowercase text-forest-900/55">
              coastal concept
            </p>
            <h1 className="max-w-5xl font-serif text-5xl font-light lowercase leading-none md:text-7xl lg:text-8xl">
              open air garden design for coastal homes.
            </h1>
          </div>
          <ConceptLinks current="coastal" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[460px] overflow-hidden bg-forest-900">
            <img
              src={coastalImages[0].src}
              alt={coastalImages[0].alt}
              className="h-full min-h-[460px] w-full object-cover"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div className="border border-forest-900/15 p-8 md:p-10">
              <p className="max-w-md text-lg leading-relaxed text-forest-900/75">
                A brighter portfolio direction built around large breathing
                room, warm plant detail, and quick paths into design, build,
                and fine gardening.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-5 border-t border-forest-900/15 pt-8 text-sm lowercase text-forest-900/70">
                <span>design</span>
                <span>build</span>
                <span>care</span>
              </div>
            </div>
            <img
              src={coastalImages[1].src}
              alt={coastalImages[1].alt}
              className="h-[280px] w-full object-cover sm:h-full lg:h-[280px]"
            />
          </div>
        </div>
      </section>

      <section id="services" className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[1700px] gap-10 px-6 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
          <div>
            <p className="mb-5 text-xs lowercase text-forest-900/55">
              what the page sells first
            </p>
            <h2 className="font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              one clear path from first walk to mature garden.
            </h2>
          </div>

          <div className="space-y-6">
            {SERVICES.map((service, index) => (
              <article
                key={service.title}
                className="grid gap-5 border-t border-forest-900/15 pt-6 md:grid-cols-[180px_1fr]"
              >
                <img
                  src={serviceImages[index].src}
                  alt={serviceImages[index].alt}
                  className="h-36 w-full object-cover md:h-44"
                />
                <div>
                  <p className="mb-3 text-xs lowercase text-clay">
                    0{index + 1}
                  </p>
                  <h3 className="mb-3 font-serif text-3xl lowercase">
                    {service.title}
                  </h3>
                  <p className="max-w-2xl leading-relaxed text-forest-900/70">
                    {service.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-4xl font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              a wider, more editorial project gallery.
            </h2>
            <a href={`mailto:${SITE.emails[0]}`} className="under-grow text-sm lowercase">
              ask about a project
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-5">
            {coastalImages.map((image, index) => (
              <figure
                key={image.src}
                className={[
                  "border-t border-forest-900/15 pt-4",
                  index === 0 || index === 4 ? "md:pt-12" : "",
                ].join(" ")}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-72 w-full object-cover md:h-[520px]"
                />
                <figcaption className="mt-4 text-sm lowercase text-forest-900/65">
                  {image.project}, {image.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-forest-900 py-20 text-cream md:py-28">
        <div className="mx-auto grid w-full max-w-[1700px] gap-10 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-16">
          <img
            src={ABOUT.founderImg}
            alt="Kelly Brooks in a garden"
            className="h-[420px] w-full object-cover md:h-[620px]"
          />
          <div className="self-center">
            <p className="mb-6 text-xs lowercase text-cream/55">
              founder led
            </p>
            <h2 className="mb-8 font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              personal design judgment, carried into the maintenance.
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-cream/72">
              {ABOUT.paragraphs[1]}
            </p>
          </div>
        </div>
      </section>

      <section id="process" className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16">
          <h2 className="mb-12 max-w-3xl font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
            a calm process page instead of a heavy sales pitch.
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[PROCESS.design, PROCESS.build, PROCESS.maintain].map((item) => (
              <article
                key={item.label}
                className="border-l border-forest-900/20 pl-6"
              >
                <img
                  src={item.image}
                  alt={`${item.label} process`}
                  className="mb-6 h-56 w-full object-cover"
                />
                <h3 className="mb-4 font-serif text-3xl lowercase">
                  {item.label}
                </h3>
                <p className="leading-relaxed text-forest-900/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-6 md:px-12 lg:grid-cols-[1fr_0.8fr] lg:px-16">
          <div>
            <p className="mb-5 text-xs lowercase text-forest-900/55">
              contact page direction
            </p>
            <h2 className="mb-8 font-serif text-5xl font-light lowercase leading-none md:text-7xl">
              tell us about the property.
            </h2>
            <div className="flex flex-wrap gap-3 text-sm lowercase">
              <a
                href={`mailto:${SITE.emails[0]}`}
                className="inline-flex min-h-12 items-center bg-forest-900 px-5 text-cream transition-colors hover:bg-forest-700"
              >
                email kelly
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center border border-forest-900/20 px-5 transition-colors hover:bg-forest-900 hover:text-cream"
              >
                instagram
              </a>
            </div>
          </div>
          <img
            src={coastalImages[4].src}
            alt={coastalImages[4].alt}
            className="h-[360px] w-full object-cover md:h-[500px]"
          />
        </div>
      </section>
    </div>
  );
}
