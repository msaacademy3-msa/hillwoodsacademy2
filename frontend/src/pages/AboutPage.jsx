import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { CtaBand, PageBanner } from "../components/Layout";
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
  usePageTitle,
} from "../components/Motion";
import { Eyebrow } from "../components/ui";
import {
  CORE_VALUES,
  LEADERSHIP_TEAM,
  MISSION_STATEMENT,
  SCHOOL,
  SCHOOL_INFO,
  TIMELINE_MILESTONES,
  VISION_STATEMENT,
  YEARS_OF_EXCELLENCE,
} from "../data/school";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const VALUE_ICONS = {
  Award,
  Lightbulb,
  ShieldCheck,
  Users,
};

function Timeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !lineRef.current
    ) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 85%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-3xl">
      <div className="absolute top-2 bottom-2 left-[27px] w-0.5 bg-navy-900/10 sm:left-[35px]" />
      <div
        ref={lineRef}
        className="absolute top-2 bottom-2 left-[27px] w-0.5 bg-gradient-to-b from-gold-500 via-crimson-500 to-gold-400 sm:left-[35px]"
      />
      <ol className="space-y-12">
        {TIMELINE_MILESTONES.map((item, idx) => (
          <li
            key={`${item.year}-${item.title}`}
            className="relative pl-16 sm:pl-24"
          >
            <Reveal delay={Math.min(idx * 0.05, 0.3)}>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: "spring", stiffness: 350, damping: 18 }}
                className="absolute top-0 left-0 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-gold-500 bg-navy-950 font-mono text-[11px] font-semibold text-gold-300 shadow-md transition-shadow hover:shadow-gold-500/25 sm:h-[70px] sm:w-[70px] sm:text-sm"
              >
                {item.year}
              </motion.div>
              <div className="card-shine rounded-xl border border-navy-900/5 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gold-400/40 hover:shadow-md">
                <h3 className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-700">
                  {item.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
}

export default function AboutPage() {
  usePageTitle(`About Us | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  return (
    <PageTransition>
      <PageBanner
        eyebrow="Our Story"
        title={`About ${SCHOOL.name} Saket Nagar`}
        description={`${YEARS_OF_EXCELLENCE}+ years of educational excellence — now empowering students at our ${SCHOOL.branchName} campus in ${SCHOOL.city}.`}
      />

      <section className="mx-auto max-w-7xl px-5 pt-20 pb-12 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow tone="crimson">Institutional Overview</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
                A prestigious educational institution in {SCHOOL.locality},{" "}
                {SCHOOL.city}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
                {SCHOOL_INFO.overview}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                {SCHOOL_INFO.governance}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="card-shine rounded-3xl border border-navy-900/10 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-navy-900/8 pb-4">
                  <div className="flex items-center gap-1.5 text-gold-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-gold-500 text-gold-500"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-semibold text-navy-900">
                    Rated {SCHOOL_INFO.rating} / 5
                  </span>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-crimson-500"
                    />
                    <div>
                      <span className="block font-medium text-navy-900">
                        Campus Location
                      </span>
                      <span className="text-xs text-ink-600">
                        {SCHOOL.fullAddress}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users
                      size={18}
                      className="mt-0.5 shrink-0 text-gold-500"
                    />
                    <div>
                      <span className="block font-medium text-navy-900">
                        Levels of Schooling
                      </span>
                      <span className="text-xs text-ink-600">
                        Nursery to Class VIII (CBSE-Based English Medium)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <div>
                      <span className="block font-medium text-navy-900">
                        Governance
                      </span>
                      <span className="text-xs text-ink-600">
                        Structured Academic &amp; Administrative Framework
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2">
          <Reveal>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="card-shine h-full rounded-2xl border border-navy-900/8 bg-white p-8 shadow-xs"
            >
              <Eyebrow tone="crimson">Mission</Eyebrow>
              <p className="mt-5 text-lg leading-relaxed text-ink-700">
                {MISSION_STATEMENT}
              </p>
            </motion.div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="card-shine h-full rounded-2xl border border-navy-900/8 bg-white p-8 shadow-xs"
            >
              <Eyebrow tone="crimson">Vision</Eyebrow>
              <p className="mt-5 text-lg leading-relaxed text-ink-700">
                {VISION_STATEMENT}
              </p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="bg-parchment-100/60 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Eyebrow align="center">What We Stand For</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-4 max-w-xl text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
              Our values
            </h2>
          </Reveal>

          <div className="mt-14">
            <StaggerGroup className="grid gap-6 sm:grid-cols-2">
              {CORE_VALUES.map((val) => {
                const Icon = VALUE_ICONS[val.icon];
                return (
                  <StaggerItem key={val.title}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 340, damping: 22 }}
                      className="card-shine flex h-full gap-5 rounded-2xl border border-navy-900/8 bg-white p-7 transition-shadow duration-300 hover:shadow-lg hover:shadow-navy-900/5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crimson-100 text-crimson-500">
                        <Icon size={22} strokeWidth={1.75} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-navy-900">
                          {val.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-700">
                          {val.description}
                        </p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Eyebrow align="center">Since {SCHOOL.founded}</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-4 max-w-xl text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Our journey so far
          </h2>
        </Reveal>
        <div className="mt-16">
          <Timeline />
        </div>
      </section>

      <section className="bg-parchment-100/60 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Eyebrow align="center">Leadership</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-4 max-w-xl text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
              The people behind Hillwoods
            </h2>
          </Reveal>

          <div className="mt-14">
            <StaggerGroup className="grid gap-6 sm:grid-cols-3">
              {LEADERSHIP_TEAM.map((person) => (
                <StaggerItem key={person.name}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 340, damping: 22 }}
                    className="card-shine h-full rounded-2xl border border-navy-900/8 bg-white p-7 text-center transition-shadow duration-300 hover:shadow-lg hover:shadow-navy-900/5"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: 4 }}
                      className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-400 bg-navy-950 font-display text-2xl font-semibold text-gold-300"
                    >
                      {initials(person.name)}
                    </motion.div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
                      {person.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-crimson-500">
                      {person.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-700">
                      {person.bio}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Join Our Story"
        title="Every great chapter starts with a single visit."
        description="Come see the Saket Nagar 3rd Branch campus, meet our faculty, and picture your child's next few years with us."
        buttonLabel="Plan a Campus Visit"
        buttonTo="/admissions"
      />
    </PageTransition>
  );
}
