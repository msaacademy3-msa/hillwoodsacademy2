import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  FileText,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PageBanner } from "../components/Layout";
import { PageTransition, Reveal, usePageTitle } from "../components/Motion";
import { buttonClasses, Eyebrow } from "../components/ui";
import {
  ADMISSION_STEPS,
  GRADES_LIST,
  KEY_DATES,
  REQUIRED_DOCUMENTS,
  SCHOOL,
  SCHOOL_INFO,
} from "../data/school";
import { submitAdmissionInquiry } from "../lib/api";

const INPUT_CLASS =
  "w-full rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/60 transition-colors focus:border-crimson-400 focus:outline-none";

function AdmissionInquiryForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      studentName: String(formData.get("studentName") || "").trim(),
      parentName: String(formData.get("parentName") || "").trim(),
      grade: String(formData.get("grade") || "").trim(),
      branch: String(formData.get("branch") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      await submitAdmissionInquiry(payload);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Failed to submit inquiry. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex flex-col items-center rounded-2xl border border-gold-400/40 bg-white px-8 py-16 text-center shadow-sm"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 350, delay: 0.1 }}
        >
          <CheckCircle2
            className="text-crimson-500"
            size={44}
            strokeWidth={1.5}
          />
        </motion.div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900">
          Inquiry received
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-700">
          Thank you for reaching out to Hillwoods Academy Saket Nagar (3rd
          Branch). Our admissions team will contact you within 2 working days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={buttonClasses("outline-dark", "mt-7")}
        >
          Submit another inquiry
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
            htmlFor="adm-student"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Student&apos;s Full Name
          </label>
          <input
            id="adm-student"
            required
            type="text"
            name="studentName"
            className={INPUT_CLASS}
            placeholder="e.g. Aarav Sharma"
          />
        </div>

        <div>
          <label
            htmlFor="adm-parent"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Parent / Guardian Name
          </label>
          <input
            id="adm-parent"
            required
            type="text"
            name="parentName"
            className={INPUT_CLASS}
            placeholder="e.g. Rohit Sharma"
          />
        </div>

        <div>
          <label
            htmlFor="adm-grade"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Grade Applying For
          </label>
          <select
            id="adm-grade"
            required
            name="grade"
            defaultValue=""
            className={INPUT_CLASS}
          >
            <option value="" disabled>
              Select a grade (Nursery – 8th)
            </option>
            {GRADES_LIST.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="adm-branch"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Preferred Campus Branch
          </label>
          <select
            id="adm-branch"
            name="branch"
            defaultValue="3rd Branch: Hillwoods Academy (Saket Nagar)"
            className={INPUT_CLASS}
          >
            <option value="3rd Branch: Hillwoods Academy (Saket Nagar)">
              3rd Branch: Hillwoods Academy (Saket Nagar)
            </option>
            <option value="Branch 1: C.C. Road (Uma Nagar)">
              Branch 1: Hillwoods Academy (C.C. Road)
            </option>
            <option value="Branch 2: M. S. Academy (Musaila Khurd)">
              Branch 2: M. S. Academy (Musaila Khurd)
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="adm-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Phone Number
          </label>
          <input
            id="adm-phone"
            required
            type="tel"
            name="phone"
            autoComplete="tel"
            className={INPUT_CLASS}
            placeholder="+91 90000 00000"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="adm-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Email Address
          </label>
          <input
            id="adm-email"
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
            htmlFor="adm-message"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Message{" "}
            <span className="normal-case text-ink-500/60">(optional)</span>
          </label>
          <textarea
            id="adm-message"
            name="message"
            rows={4}
            className={INPUT_CLASS}
            placeholder="Tell us a little about your child, or ask us anything."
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
              <Loader2 className="animate-spin" size={16} /> Sending inquiry…
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Submit Inquiry
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <p className="mt-4 text-center text-xs text-ink-500">
        We&apos;ll never share your details with anyone outside Hillwoods
        Academy.
      </p>
    </form>
  );
}

export default function AdmissionsPage() {
  usePageTitle(`Admissions | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  return (
    <PageTransition>
      <PageBanner
        eyebrow="Join Hillwoods Saket Nagar"
        title="Admissions"
        description="A structured, fair, and transparent process between an inquiry and your child's first day at Hillwoods Academy Saket Nagar (3rd Branch)."
      />

      <section className="mx-auto max-w-7xl px-5 pt-12 pb-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-gold-400/30 bg-gradient-to-br from-parchment-50 via-white to-parchment-100/60 p-8 shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-crimson-600">
                  <ShieldCheck size={16} />
                  Fair &amp; Transparent Admissions
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                  Welcoming students of diverse backgrounds
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-700">
                  {SCHOOL_INFO.admissions.description}
                </p>
                <p className="mt-2 text-sm text-ink-600">
                  {SCHOOL_INFO.admissions.guidance}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl bg-navy-950 p-6 text-parchment-50">
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-gold-300">
                  Admissions Office &amp; Campus
                </span>
                <p className="text-sm font-semibold">{SCHOOL.fullAddress}</p>
                <p className="mt-2 text-xs text-parchment-50/70">
                  Campus Hours: Mon – Sat 7:00 AM – 3:00 PM (Closed Sunday)
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Eyebrow>How It Works</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            The admissions process
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {ADMISSION_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="card-shine relative h-full rounded-2xl border border-navy-900/8 bg-white p-6 shadow-xs transition-shadow hover:border-gold-400/50 hover:shadow-lg"
              >
                <span className="font-display text-4xl font-semibold text-gold-400/70">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {item.description}
                </p>
                {idx < ADMISSION_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 right-[-11px] z-10 hidden h-px w-6 -translate-y-1/2 bg-navy-900/15 lg:block"
                  />
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-parchment-100/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-navy-900/8 bg-white p-8">
              <div className="flex items-center gap-3 text-crimson-500">
                <CalendarDays size={22} />
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  Key Dates
                </h3>
              </div>
              <ul className="mt-6 divide-y divide-navy-900/8">
                {KEY_DATES.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="text-sm text-ink-700">{row.label}</span>
                    <span className="font-mono text-sm font-medium text-navy-900">
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-navy-900/8 bg-white p-8">
              <div className="flex items-center gap-3 text-crimson-500">
                <FileText size={22} />
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  Documents Required
                </h3>
              </div>
              <ul className="mt-6 space-y-3">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li key={doc} className="flex gap-3 text-sm text-ink-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
        <Eyebrow align="center">Start Today</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-4 max-w-xl text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Send us an inquiry
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-md text-center text-ink-700">
            Fill in a few details and our Saket Nagar admissions office will
            reach out to schedule your campus visit.
          </p>
        </Reveal>

        <div className="mt-12">
          <AdmissionInquiryForm />
        </div>
      </section>
    </PageTransition>
  );
}
