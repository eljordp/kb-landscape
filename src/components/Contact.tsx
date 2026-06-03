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
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${project}\n\n${message}`
    );
    const subject = encodeURIComponent(
      `New project inquiry from ${name || "the website"}`
    );
    window.location.href = `mailto:${SITE.emails[0]}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-16">
        <div className="grid grid-cols-12 gap-10 md:gap-20">
          {/* left — heading + info */}
          <div className="col-span-12 md:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
              05 / Begin
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="mt-6 font-serif text-5xl md:text-7xl text-forest-900 leading-[1.02] font-light"
            >
              Tell us about
              <br />
              <span className="italic text-gold-dark">your property.</span>
            </motion.h2>

            <p className="mt-10 text-forest-800/80 text-lg leading-relaxed max-w-md">
              Whether it's a full estate design or a fine gardening routine,
              start with a note. We respond personally to every inquiry.
            </p>

            <div className="mt-14 space-y-8">
              <div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-gold-dark mb-2">
                  Email
                </div>
                <a
                  href={`mailto:${SITE.emails[0]}`}
                  className="font-serif text-2xl text-forest-900 hover:text-gold-dark transition-colors"
                >
                  {SITE.emails[0]}
                </a>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-gold-dark mb-2">
                  Service Area
                </div>
                <div className="font-serif text-2xl text-forest-900">
                  Hawai‘i — primary
                </div>
                <div className="text-forest-800/70 mt-1">
                  Selected projects on the California coast and Eastern NC.
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-gold-dark mb-2">
                  Follow
                </div>
                <a
                  href={SITE.instagram}
                  className="font-serif text-2xl text-forest-900 hover:text-gold-dark transition-colors"
                  target="_blank"
                  rel="noreferrer"
                >
                  @kbgardeners
                </a>
              </div>
            </div>
          </div>

          {/* right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="col-span-12 md:col-span-7 bg-forest-900 text-cream p-8 md:p-14"
          >
            <div className="font-serif text-3xl md:text-4xl mb-10 font-light">
              Project Inquiry
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
              <Field
                label="Name"
                value={name}
                onChange={setName}
                required
              />
              <Field
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                required
              />
            </div>

            <div className="mb-8">
              <Field
                label="Project type"
                value={project}
                onChange={setProject}
                placeholder="Full landscape design, fine gardening, water feature, etc."
              />
            </div>

            <label className="block mb-2 text-[10px] uppercase tracking-[0.35em] text-cream/60">
              Tell us about the property
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="w-full bg-transparent border-b border-cream/30 focus:border-gold-light outline-none py-3 text-cream font-serif text-lg resize-none transition-colors"
              placeholder="Lot size, current state, vision..."
            />

            <button
              type="submit"
              className="mt-10 w-full md:w-auto px-10 py-4 bg-cream text-forest-900 text-[12px] uppercase tracking-widest hover:bg-gold-light transition-colors"
            >
              Send inquiry
            </button>

            <p className="mt-6 text-cream/50 text-xs">
              Or email us directly at{" "}
              <a
                href={`mailto:${SITE.emails[0]}`}
                className="text-cream underline underline-offset-4"
              >
                {SITE.emails[0]}
              </a>
              .
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block mb-2 text-[10px] uppercase tracking-[0.35em] text-cream/60">
        {label}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-cream/30 focus:border-gold-light outline-none py-3 text-cream font-serif text-lg transition-colors placeholder:text-cream/30 placeholder:font-sans placeholder:text-sm"
      />
    </div>
  );
}
