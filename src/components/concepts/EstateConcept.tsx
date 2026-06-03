import { ConceptLinks } from "./ConceptLinks";
import { ABOUT, GALLERY, PROCESS, SERVICES, SITE } from "../../data/content";

const estateImages = [
  {
    src: "/images/kb/estate-garden.jpg",
    alt: "Estate garden with layered planting",
    project: "Estate garden",
    location: "Hawaii",
  },
  GALLERY[0],
  GALLERY[5],
  GALLERY[10],
  GALLERY[1],
  GALLERY[12],
];

const caseStudies = [
  {
    title: "entry sequence",
    body:
      "A more architectural homepage direction that treats the garden as the first impression of the property.",
    image: GALLERY[0],
  },
  {
    title: "outdoor room",
    body:
      "Large project imagery gets paired with short, useful copy so a homeowner can understand scope fast.",
    image: GALLERY[10],
  },
  {
    title: "water and stone",
    body:
      "Hardscape, planting, irrigation, lighting, and water features can sit together as one complete service story.",
    image: GALLERY[1],
  },
];

export function EstateConcept() {
  return (
    <div className="bg-cream text-forest-900">
      <section
        id="top"
        className="mx-auto w-full max-w-[1700px] px-6 pb-8 pt-32 md:px-12 lg:px-16"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-xs lowercase text-forest-900/55">
              estate concept
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-light lowercase leading-none md:text-7xl lg:text-8xl">
              a portfolio built like a private estate studio.
            </h1>
          </div>
          <ConceptLinks current="estate" />
        </div>
      </section>

      <section className="bg-forest-950 text-cream">
        <div className="mx-auto grid w-full max-w-[1900px] gap-0 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="flex min-h-[520px] flex-col justify-between px-6 py-12 md:px-12 lg:px-16">
            <div>
              <p className="mb-8 text-xs lowercase text-cream/55">
                landscape design and fine gardening
              </p>
              <p className="max-w-xl font-serif text-3xl font-light leading-tight text-cream/88 md:text-5xl">
                Quiet, structured, and more premium. This version leads with
                property value, selected work, and a stronger case study rhythm.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/18 pt-8 text-sm lowercase text-cream/60">
              <span>{SITE.location}</span>
              <span>20 plus years</span>
              <span>design to care</span>
            </div>
          </div>
          <div className="grid min-h-[520px] grid-cols-2">
            <img
              src={estateImages[0].src}
              alt={estateImages[0].alt}
              className="h-full min-h-[520px] w-full object-cover"
            />
            <div className="grid grid-rows-2">
              <img
                src={estateImages[1].src}
                alt={estateImages[1].alt}
                className="h-full min-h-[260px] w-full object-cover"
              />
              <img
                src={estateImages[2].src}
                alt={estateImages[2].alt}
                className="h-full min-h-[260px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
          <div className="mb-10 grid gap-6 md:grid-cols-[0.7fr_1fr] md:items-end">
            <p className="text-xs lowercase text-forest-900/55">
              selected property stories
            </p>
            <h2 className="font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              larger image placement, fewer words, stronger proof.
            </h2>
          </div>

          <div className="space-y-10">
            {caseStudies.map((item, index) => (
              <article
                key={item.title}
                className={[
                  "grid gap-6 border-t border-forest-900/15 pt-8 md:grid-cols-2 md:items-center",
                  index % 2 === 1 ? "md:[&>img]:order-2" : "",
                ].join(" ")}
              >
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  className="h-[360px] w-full object-cover md:h-[540px]"
                />
                <div className="max-w-xl md:px-8">
                  <p className="mb-5 text-xs lowercase text-clay">
                    case 0{index + 1}
                  </p>
                  <h3 className="mb-5 font-serif text-4xl lowercase leading-tight md:text-5xl">
                    {item.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-forest-900/70">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-forest-900 py-20 text-cream md:py-28">
        <div className="mx-auto grid w-full max-w-[1700px] gap-10 px-6 md:px-12 lg:grid-cols-[0.7fr_1.3fr] lg:px-16">
          <div>
            <p className="mb-5 text-xs lowercase text-cream/55">
              capabilities
            </p>
            <h2 className="font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              the service menu becomes a studio menu.
            </h2>
          </div>
          <div className="grid gap-0 border-y border-cream/18">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="grid gap-5 border-b border-cream/18 py-8 last:border-b-0 md:grid-cols-[0.35fr_1fr]"
              >
                <h3 className="font-serif text-3xl lowercase">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-cream/68">{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-6 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/kb/kelly-in-garden.jpg"
              alt="Kelly Brooks working in a garden"
              className="h-[420px] w-full object-cover"
            />
            <img
              src={estateImages[4].src}
              alt={estateImages[4].alt}
              className="mt-16 h-[420px] w-full object-cover"
            />
          </div>
          <div className="self-center">
            <p className="mb-5 text-xs lowercase text-forest-900/55">
              studio profile
            </p>
            <h2 className="mb-8 font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              field experience, design training, and care after install.
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-forest-900/72">
              {ABOUT.paragraphs[0]}
            </p>
          </div>
        </div>
      </section>

      <section id="process" className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-4xl font-serif text-4xl font-light lowercase leading-tight md:text-6xl">
              process reads like a project roadmap.
            </h2>
            <p className="max-w-md leading-relaxed text-forest-900/65">
              This layout gives each phase room to feel deliberate, useful, and
              more consultative.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[PROCESS.design, PROCESS.build, PROCESS.maintain].map((item) => (
              <article
                key={item.label}
                className="min-h-[360px] border border-forest-900/15 p-7"
              >
                <p className="mb-8 text-xs lowercase text-clay">
                  {item.label}
                </p>
                <p className="font-serif text-2xl leading-snug text-forest-900/88">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-forest-950 py-20 text-cream md:py-28">
        <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-6 md:px-12 lg:grid-cols-[0.75fr_1.25fr] lg:px-16">
          <img
            src={estateImages[5].src}
            alt={estateImages[5].alt}
            className="h-[420px] w-full object-cover"
          />
          <div className="self-center">
            <p className="mb-5 text-xs lowercase text-cream/55">
              start the estate conversation
            </p>
            <h2 className="mb-8 font-serif text-5xl font-light lowercase leading-none md:text-7xl">
              bring the property into focus.
            </h2>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-cream/68">
              A direct contact close with just enough polish for a premium
              residential client.
            </p>
            <div className="flex flex-wrap gap-3 text-sm lowercase">
              <a
                href={`mailto:${SITE.emails[0]}`}
                className="inline-flex min-h-12 items-center bg-cream px-5 text-forest-900 transition-colors hover:bg-cream-200"
              >
                email kelly
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center border border-cream/25 px-5 text-cream transition-colors hover:bg-cream hover:text-forest-900"
              >
                instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
