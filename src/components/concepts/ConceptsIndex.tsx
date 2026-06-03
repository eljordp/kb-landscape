import { ConceptLinks } from "./ConceptLinks";
import { GALLERY } from "../../data/content";

const concepts = [
  {
    name: "coastal",
    href: "/concepts/coastal",
    image: GALLERY[2],
    title: "airy portfolio",
    body:
      "A lighter layout with bigger breathing room, horizontal photo rhythm, and a softer contact close.",
  },
  {
    name: "estate",
    href: "/concepts/estate",
    image: GALLERY[0],
    title: "private studio",
    body:
      "A darker case study layout with a premium tone, structured service menu, and stronger project proof.",
  },
];

export function ConceptsIndex() {
  return (
    <div className="bg-cream text-forest-900">
      <section
        id="top"
        className="mx-auto w-full max-w-[1700px] px-6 py-32 md:px-12 lg:px-16"
      >
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-xs lowercase text-forest-900/55">
              layout concepts
            </p>
            <h1 className="max-w-5xl font-serif text-5xl font-light lowercase leading-none md:text-7xl lg:text-8xl">
              two alternate directions, same real KB work.
            </h1>
          </div>
          <ConceptLinks current="original" />
        </div>

        <div id="gallery" className="grid gap-6 lg:grid-cols-2">
          {concepts.map((concept) => (
            <a
              key={concept.href}
              href={concept.href}
              className="group block border border-forest-900/15 transition-colors hover:bg-cream-50"
            >
              <img
                src={concept.image.src}
                alt={concept.image.alt}
                className="h-[420px] w-full object-cover"
              />
              <div className="p-7 md:p-9">
                <p className="mb-3 text-xs lowercase text-clay">
                  {concept.name}
                </p>
                <h2 className="mb-4 font-serif text-4xl lowercase leading-tight">
                  {concept.title}
                </h2>
                <p className="max-w-xl leading-relaxed text-forest-900/70">
                  {concept.body}
                </p>
                <span className="mt-8 inline-flex min-h-11 items-center border border-forest-900/20 px-5 text-sm lowercase transition-colors group-hover:bg-forest-900 group-hover:text-cream">
                  view concept
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
