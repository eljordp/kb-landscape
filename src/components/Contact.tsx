import { useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "../data/content";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New inquiry from ${name || "the website"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${project}\n\n${message}`
    );
    window.location.href = `mailto:${SITE.emails[0]}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="relative bg-cream text-forest-900 py-32 md:py-44"
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12 lg:px-16">
        {/* opener - no hairline above (rhythm break with previous dark band) */}
        <div className="mb-24 md:mb-32 max-w-4xl">
          <div className="flex items-center gap-4 mb-10 text-[11px] tracking-normal lowercase text-forest-900/60">
            <span className="h-px w-10 bg-clay" />
            <span>start a conversation</span>
          </div>
          <h2 className="font-serif font-light lowercase text-5xl md:text-7xl lg:text-8xl leading-none">
            tell us about<br />
            <span className="italic">your land.</span>
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-y-12 gap-x-0 md:gap-20">
          {/* LEFT - clean text block, no form */}
          <div className="col-span-12 md:col-span-5">
            <div className="space-y-12">
              <div>
                <div className="text-xs tracking-normal lowercase text-forest-900/55 mb-3">
                  address
                </div>
                <div className="font-serif text-2xl md:text-[26px] leading-snug">
                  {SITE.address}
                </div>
              </div>

              <div>
                <div className="text-xs tracking-normal lowercase text-forest-900/55 mb-3">
                  email
                </div>
                <a
                  href={`mailto:${SITE.emails[0]}`}
                  className="font-serif text-2xl md:text-[26px] leading-snug under-grow"
                >
                  {SITE.emails[0]}
                </a>
              </div>

              <div>
                <div className="text-xs tracking-normal lowercase text-forest-900/55 mb-3">
                  instagram
                </div>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif text-2xl md:text-[26px] leading-snug under-grow"
                >
                  {SITE.instagramHandle}
                </a>
              </div>

              <div>
                <div className="text-xs tracking-normal lowercase text-forest-900/55 mb-3">
                  service area
                </div>
                <div className="font-serif text-2xl md:text-[26px] leading-snug">
                  Hawaii primary.
                </div>
                <div className="text-forest-900/70 text-[15px] leading-relaxed mt-2 max-w-xs">
                  Selected residential and estate projects on the California
                  coast and Eastern North Carolina.
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - minimal inquiry: prompt + name + textarea + button */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="col-span-12 md:col-span-7 md:pt-2"
          >
            <p className="font-serif font-light italic text-2xl md:text-3xl leading-snug text-forest-900/85 max-w-prose mb-14">
              Send a short note. Tell us about the property, the vision, and
              when you'd like to start. We respond personally to every inquiry.
            </p>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <label className="block">
                <span className="text-xs tracking-normal lowercase text-forest-900/55">
                  your name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="block w-full bg-transparent border-b border-forest-900/30 focus:border-forest-900 outline-none py-4 mt-3 font-serif text-2xl text-forest-900 transition-colors"
                />
              </label>

              <label className="block">
                <span className="text-xs tracking-normal lowercase text-forest-900/55">
                  your email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="block w-full bg-transparent border-b border-forest-900/30 focus:border-forest-900 outline-none py-4 mt-3 font-serif text-2xl text-forest-900 transition-colors"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="text-xs tracking-normal lowercase text-forest-900/55">
                  project type
                </span>
                <input
                  type="text"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  placeholder="Design, build, weekly fine gardening, water feature..."
                  className="block w-full bg-transparent border-b border-forest-900/30 focus:border-forest-900 outline-none py-4 mt-3 font-serif text-xl text-forest-900 placeholder:text-forest-900/30 placeholder:font-sans placeholder:text-sm transition-colors"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="text-xs tracking-normal lowercase text-forest-900/55">
                  the note
                </span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  required
                  placeholder="Lot size, current state, what you're imagining..."
                  className="block w-full bg-transparent border-b border-forest-900/30 focus:border-forest-900 outline-none py-4 mt-3 font-serif text-xl text-forest-900 placeholder:text-forest-900/30 placeholder:font-sans placeholder:text-sm resize-none transition-colors"
                />
              </label>

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center bg-forest-900 px-6 text-sm lowercase text-cream transition-colors hover:bg-forest-700 md:justify-self-start"
              >
                send the note
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
