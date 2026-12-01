import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
} from "lucide-react";
import { PageBanner } from "../components/Layout";
import { PageTransition, Reveal, usePageTitle } from "../components/Motion";
import { buttonClasses } from "../components/ui";
import {
  CONTACT_NUMBERS,
  OFFICE_HOURS_SUMMARY,
  SCHOOL,
} from "../data/school";
import { submitContactMessage } from "../lib/api";

const INPUT_CLASS =
  "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/60 transition-colors focus:border-crimson-400 focus:outline-none";

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      await submitContactMessage(payload);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Failed to send message. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex flex-col items-center rounded-2xl border border-gold-400/40 bg-white px-8 py-14 text-center shadow-sm"
      >
        <CheckCircle2 className="text-crimson-500" size={40} strokeWidth={1.5} />
        <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-700">
          Thanks for writing in to Hillwoods Academy Saket Nagar (3rd Branch) —
          we&apos;ll get back to you within 1–2 working days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={buttonClasses("outline-dark", "mt-6")}
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-navy-900/8 bg-white p-7 shadow-sm sm:p-9"
    >
      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            required
            type="text"
            name="name"
            autoComplete="name"
            className={INPUT_CLASS}
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            className={INPUT_CLASS}
            placeholder="+91 90000 00000"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            required
            type="email"
            name="email"
            autoComplete="email"
            className={INPUT_CLASS}
            placeholder="you@example.com"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            required
            name="message"
            rows={5}
            className={INPUT_CLASS}
            placeholder="How can we help?"
          />
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={status === "submitting"}
        className={buttonClasses("primary", "mt-7 w-full disabled:opacity-70")}
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "submitting" ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="animate-spin" size={16} /> Sending…
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Send Message
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </form>
  );
}

export default function ContactPage() {
  usePageTitle(`Contact | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SCHOOL.mapEmbedQuery
  )}&output=embed`;

  return (
    <PageTransition>
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Us"
        description={`We're based in ${SCHOOL.locality}, ${SCHOOL.city} (${SCHOOL.state}) — reach out any time, or drop by our 3rd Branch campus during office hours.`}
      />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Reveal>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-shine rounded-2xl border border-navy-900/8 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center gap-3 text-crimson-500">
                  <MapPin size={20} />
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    Visit Campus
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {SCHOOL.fullAddress}
                </p>
              </motion.div>
            </Reveal>

            <Reveal delay={0.06}>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-shine mt-6 rounded-2xl border border-navy-900/8 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center gap-3 text-crimson-500">
                  <Phone size={20} />
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    Call or Email
                  </h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {CONTACT_NUMBERS.map((item) => (
                    <li
                      key={item.label}
                      className="flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <span className="text-ink-500">{item.label}</span>
                      <span className="font-medium text-navy-900">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>

            <Reveal delay={0.12}>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-shine mt-6 rounded-2xl border border-navy-900/8 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center gap-3 text-crimson-500">
                  <Clock size={20} />
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    Office Hours
                  </h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {OFFICE_HOURS_SUMMARY.map((item) => (
                    <li
                      key={item.day}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-ink-500">{item.day}</span>
                      <span className="font-medium text-navy-900">
                        {item.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>

        <div className="mt-16 border-t border-navy-900/8 pt-16">
          <h3 className="text-center font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
            Our 3 School Branches
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-ink-600">
            Connect with our Saket Nagar 3rd Branch campus or either of our
            sister campuses in Deoria.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <motion.div
              whileHover={{ y: -4 }}
              className="card-shine rounded-2xl border border-gold-400/50 bg-white p-6 shadow-sm"
            >
              <span className="rounded-full bg-gold-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                3rd Branch (Featured)
              </span>
              <h4 className="mt-3 font-display text-lg font-semibold text-navy-950">
                Hillwoods Academy
              </h4>
              <p className="mt-1 text-xs font-medium text-crimson-600">
                Saket Nagar, Deoria
              </p>
              <p className="mt-2 text-xs text-ink-600">
                Classes: Nursery to Class VIII
              </p>
              <div className="mt-4 border-t border-navy-900/6 pt-3 text-xs">
                <span className="font-medium text-navy-900">Phone: </span>
                <div className="mt-1 flex flex-col gap-1 text-gold-700">
                  <a href="tel:+917703017200" className="hover:underline">
                    +91 77030 17200
                  </a>
                  <a href="tel:+918601007103" className="hover:underline">
                    +91 86010 07103
                  </a>
                </div>
                <a
                  href="https://hillwoodsacademy2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-crimson-600 hover:underline"
                >
                  <span>Visit Website</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="card-shine rounded-2xl border border-navy-900/8 bg-white p-6 shadow-sm"
            >
              <span className="rounded-full bg-crimson-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson-600">
                Branch 1 (Main Campus)
              </span>
              <h4 className="mt-3 font-display text-lg font-semibold text-navy-950">
                Hillwoods Academy
              </h4>
              <p className="mt-1 text-xs font-medium text-crimson-600">
                C.C. Road, Uma Nagar, Deoria
              </p>
              <p className="mt-2 text-xs text-ink-600">
                Classes: Nursery to Class VIII
              </p>
              <div className="mt-4 border-t border-navy-900/6 pt-3 text-xs">
                <span className="font-medium text-navy-900">Phone: </span>
                <div className="mt-1 flex flex-col gap-1 text-gold-700">
                  <a href="tel:+917703017100" className="hover:underline">
                    +91 77030 17100
                  </a>
                  <a href="tel:+917703017200" className="hover:underline">
                    +91 77030 17200
                  </a>
                  <a href="tel:+917703017300" className="hover:underline">
                    +91 77030 17300
                  </a>
                </div>
                <a
                  href="https://hillwoodacademy.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-crimson-600 hover:underline"
                >
                  <span>Visit Website</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="card-shine rounded-2xl border border-navy-900/8 bg-white p-6 shadow-sm"
            >
              <span className="rounded-full bg-navy-900/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-navy-800">
                Branch 2 (CBSE Sister Campus)
              </span>
              <h4 className="mt-3 font-display text-lg font-semibold text-navy-950">
                M. S. Academy
              </h4>
              <p className="mt-1 text-xs font-medium text-crimson-600">
                Musaila Khurd, Deoria
              </p>
              <p className="mt-2 text-xs text-ink-600">
                CBSE-based English-Medium
              </p>
              <div className="mt-4 border-t border-navy-900/6 pt-3 text-xs">
                <span className="font-medium text-navy-900">Contact: </span>
                <div className="mt-1 flex flex-col gap-1 text-gold-700">
                  <a href="tel:+919453017200" className="hover:underline">
                    +91 94530 17200
                  </a>
                  <a
                    href="mailto:msacademy200@gmail.com"
                    className="text-navy-700 hover:underline"
                  >
                    msacademy200@gmail.com
                  </a>
                </div>
                <a
                  href="https://msacademy-ms.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-crimson-600 hover:underline"
                >
                  <span>Visit Website</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-navy-900/8 shadow-sm">
            <iframe
              title={`${SCHOOL.name} ${SCHOOL.branchName} location map`}
              src={mapUrl}
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
