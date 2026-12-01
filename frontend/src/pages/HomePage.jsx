import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Filter,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Quote,
  School,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { CtaBand } from "../components/Layout";
import {
  AnimatedCounter,
  FloatingOrb,
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
  usePageTitle,
} from "../components/Motion";
import { buttonClasses, cn, Eyebrow, LaurelOrnament } from "../components/ui";
import {
  BRANCHES,
  DEFAULT_NOTICES,
  FAQS,
  HERO_STATS,
  JOURNEY_STAGES,
  MARQUEE_ITEMS,
  MISSION_STATEMENT,
  SCHOOL,
  SCHOOL_INFO,
  TESTIMONIALS,
  WEEKLY_TIMETABLE,
  YEARS_OF_EXCELLENCE,
} from "../data/school";
import { fetchNotices } from "../lib/api";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function HeroSection() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "28%"]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "55%"]
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[94vh] min-h-[640px] w-full overflow-hidden bg-navy-950"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[12%] h-[130%] w-full"
      >
        <motion.img
          initial={reduced ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src="/hero.jpg"
          alt="Hillwoods Academy Saket Nagar 3rd Branch campus in Deoria"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/35" />
        <div className="absolute inset-0 bg-navy-950/20" />
      </motion.div>

      <FloatingOrb
        delay={0}
        className="pointer-events-none absolute top-24 right-16 z-10 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl"
      />
      <FloatingOrb
        delay={2.5}
        className="pointer-events-none absolute bottom-24 left-10 z-10 h-72 w-72 rounded-full bg-crimson-500/15 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute top-5 right-5 z-20"
      >
        <Link
          to="/admin"
          className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/75 backdrop-blur-sm transition-all hover:scale-105 hover:bg-white/20 hover:text-white"
        >
          <ShieldCheck size={14} />
          Admin Panel
        </Link>
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-gold-300"
        >
          <LaurelOrnament />
          <span>
            {SCHOOL.locality}, {SCHOOL.city} · 3rd Branch
          </span>
          <LaurelOrnament flip />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-parchment-50 sm:text-6xl lg:text-7xl"
        >
          Dedicated to{" "}
          <motion.span
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="italic text-gold-300"
          >
            excellence
          </motion.span>
          , in Saket Nagar.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-parchment-50/80"
        >
          {SCHOOL.name} — {SCHOOL.branchName} brings our trusted Deoria legacy
          from Nursery to Class VIII to Saket Nagar, with smart classrooms,
          modern computer lab, daily games period, and individualized care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link to="/admissions" className={buttonClasses("primary")}>
              Begin Admission
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link to="/about" className={buttonClasses("outline-light")}>
              Discover Hillwoods
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-parchment-50/60"
        aria-hidden="true"
      >
        <ChevronDown size={26} />
      </motion.div>
    </section>
  );
}

function StatsBar() {
  return (
    <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-5 lg:px-8">
      <StaggerGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-gold-500/15 shadow-2xl shadow-navy-950/25 sm:grid-cols-4">
        {HERO_STATS.map((stat) => (
          <StaggerItem
            key={stat.label}
            className="card-shine flex flex-col items-center gap-1 bg-navy-900 px-4 py-9 text-center transition-colors duration-300 hover:bg-navy-800"
          >
            <span className="font-mono text-4xl font-semibold text-gold-300 sm:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="mt-1 max-w-[10rem] text-xs uppercase tracking-[0.12em] text-parchment-50/70">
              {stat.label}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}

function MarqueeTicker() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="mt-20 border-y border-navy-900/10 bg-navy-900 py-4 text-parchment-50/85">
      <div className="overflow-hidden font-mono text-xs uppercase tracking-[0.2em]">
        <div className="animate-marquee flex w-max items-center">
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center whitespace-nowrap px-6"
            >
              <span>{item}</span>
              <span className="ml-6 text-gold-400" aria-hidden="true">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function NoticeBoardSection() {
  const [notices, setNotices] = useState(DEFAULT_NOTICES);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeNotice, setActiveNotice] = useState(null);

  useEffect(() => {
    let active = true;
    fetchNotices().then((list) => {
      if (active && Array.isArray(list) && list.length > 0) {
        setNotices(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeNotice) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveNotice(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeNotice]);

  const categories = [
    "All",
    ...new Set(notices.map((n) => n.category || "General")),
  ];

  const filtered =
    selectedCategory === "All"
      ? notices
      : notices.filter((n) => (n.category || "General") === selectedCategory);

  return (
    <section
      id="notices"
      className="relative scroll-mt-20 bg-parchment-50 py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <FloatingOrb className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl" />
        <FloatingOrb
          delay={2}
          className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-crimson-500/5 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Eyebrow tone="crimson">Announcements &amp; Circulars</Eyebrow>
              <span className="flex items-center gap-1.5 rounded-full border border-crimson-200 bg-crimson-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-crimson-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-crimson-500" />
                Live Notice Board
              </span>
            </div>

            <Reveal delay={0.05}>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
                School Notice Board
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-3 max-w-2xl text-base text-ink-700">
                Stay updated with official school announcements, examination
                schedules, holiday circulars, and event updates from Hillwoods
                Academy Saket Nagar (3rd Branch).
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-xl border border-navy-900/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 shadow-xs transition-all hover:border-gold-500 hover:bg-gold-50 hover:text-navy-950"
              >
                <Megaphone size={15} className="text-crimson-600" />
                <span>Staff / Admin: Post Notice</span>
              </Link>
            </motion.div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-navy-900/10 pb-4">
          <div className="mr-2 flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink-500">
            <Filter size={13} />
            <span>Filter:</span>
          </div>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors duration-200",
                  active
                    ? "text-gold-300"
                    : "border border-navy-900/10 bg-white text-ink-700 hover:border-gold-400 hover:text-navy-950"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="notice-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-navy-950 shadow-md shadow-navy-950/20"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((notice, idx) => (
              <motion.article
                key={notice._id || notice.id || idx}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={cn(
                  "card-shine group relative flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl",
                  notice.isUrgent
                    ? "border-crimson-400/50 ring-2 ring-crimson-400/15"
                    : "border-navy-900/10 hover:border-gold-400/50"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-parchment-100 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-800">
                      <Calendar size={12} className="text-gold-600" />
                      {notice.date || "Recent"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {notice.isUrgent && (
                        <span className="rounded-full bg-crimson-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                          Important
                        </span>
                      )}
                      <span className="rounded-full border border-navy-900/10 bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-600">
                        {notice.category || "General"}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-950 transition-colors group-hover:text-crimson-600">
                    {notice.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-ink-700">
                    {notice.content}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-navy-900/6 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveNotice(notice)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-crimson-600 hover:text-crimson-700"
                  >
                    <span>Read Details</span>
                    <ChevronRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </button>

                  {notice.link &&
                    (notice.link.startsWith("/") && !notice.link.includes("#") ? (
                      <Link
                        to={notice.link}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-navy-950"
                      >
                        <span>{notice.linkText || "View Link"}</span>
                        <ExternalLink size={12} />
                      </Link>
                    ) : (
                      <a
                        href={notice.link}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-navy-950"
                      >
                        <span>{notice.linkText || "View Link"}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {activeNotice && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveNotice(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="notice-modal-title"
              className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 18 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 18 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/20 bg-white p-7 shadow-2xl sm:p-9"
              >
                <button
                  type="button"
                  onClick={() => setActiveNotice(null)}
                  className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-parchment-100 text-ink-600 transition-colors hover:bg-crimson-50 hover:text-crimson-600"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-parchment-100 px-3 py-1 font-mono text-xs font-semibold text-navy-900">
                    📅 {activeNotice.date}
                  </span>
                  <span className="rounded-full bg-gold-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-gold-800">
                    {activeNotice.category}
                  </span>
                  {activeNotice.isUrgent && (
                    <span className="rounded-full bg-crimson-600 px-2.5 py-0.5 text-xs font-bold text-white">
                      Important
                    </span>
                  )}
                </div>

                <h3
                  id="notice-modal-title"
                  className="mt-4 font-display text-2xl font-bold text-navy-950"
                >
                  {activeNotice.title}
                </h3>

                <div className="mt-6 rounded-2xl border border-navy-900/5 bg-parchment-50 p-5 text-sm leading-relaxed text-ink-800">
                  <p className="whitespace-pre-line">{activeNotice.content}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy-900/10 pt-5">
                  {activeNotice.link ? (
                    <Link
                      to={
                        activeNotice.link.includes("#")
                          ? "/"
                          : activeNotice.link
                      }
                      onClick={() => setActiveNotice(null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-crimson-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-crimson-700"
                    >
                      <span>
                        {activeNotice.linkText || "Open Link / Details"}
                      </span>
                      <ExternalLink size={14} />
                    </Link>
                  ) : (
                    <span className="text-xs text-ink-500">
                      Official Notice · Hillwoods Academy Saket Nagar
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveNotice(null)}
                    className="cursor-pointer rounded-xl border border-navy-900/15 px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-parchment-100"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function PurposeSection() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -10, scale: 1.12 },
          {
            yPercent: 10,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
      if (badgeRef.current) {
        gsap.from(badgeRef.current, {
          scale: 0,
          rotation: -20,
          duration: 0.8,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: badgeRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="shield-clip aspect-[4/5] w-full max-w-md overflow-hidden bg-navy-900 shadow-2xl">
              <img
                ref={imgRef}
                src="/hero.jpg"
                alt={`${SCHOOL.name} ${SCHOOL.branchName} campus`}
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={badgeRef}
              className="animate-float-slow absolute -bottom-6 -right-2 flex flex-col items-center justify-center rounded-full bg-crimson-500 px-6 py-6 text-center text-parchment-50 shadow-xl shadow-crimson-500/30 sm:right-6"
            >
              <span className="font-mono text-2xl font-semibold leading-none">
                {YEARS_OF_EXCELLENCE}+
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.15em]">
                Years
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Eyebrow>Our Purpose</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
              Excellence isn&apos;t a slogan on our crest — it&apos;s the
              standard we teach to.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-ink-700">
              {MISSION_STATEMENT}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Link
                to="/about"
                className="link-underline mt-7 inline-flex items-center gap-2 font-semibold text-crimson-500"
              >
                Read our full story →
              </Link>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const JOURNEY_ICONS = {
  Sprout,
  BookOpen,
  FlaskConical,
  GraduationCap,
};

const JOURNEY_META = [
  {
    step: "01",
    ageRange: "Ages 3 – 5",
    accentColor: "from-amber-500/20 via-gold-500/10 to-transparent",
    badgeBg: "bg-gold-50 text-gold-700 border-gold-200",
    highlights: ["Montessori & Play-Way", "Phonics & Speech", "Creative Expression"],
  },
  {
    step: "02",
    ageRange: "Ages 6 – 8",
    accentColor: "from-crimson-500/20 via-rose-500/10 to-transparent",
    badgeBg: "bg-crimson-50 text-crimson-700 border-crimson-200",
    highlights: ["Foundational Literacy", "Mathematics & EVS", "Daily Games & Art"],
  },
  {
    step: "03",
    ageRange: "Ages 9 – 10",
    accentColor: "from-blue-600/20 via-indigo-500/10 to-transparent",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    highlights: ["Computer Lab Intro", "Science Discovery", "Public Speaking & Games"],
  },
  {
    step: "04",
    ageRange: "Ages 11 – 14",
    accentColor: "from-emerald-600/20 via-teal-500/10 to-transparent",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    highlights: ["Specialist Educators", "Computer Lab & Coding", "Annual Sports Meet"],
  },
];

function AcademicJourneySection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const lineRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 36,
          opacity: 0,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
        });
      }

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 80%",
              scrub: 0.8,
            },
          }
        );
      }

      const cards = cardRefs.current.filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, scale: 0.94, rotationX: 8, transformPerspective: 1200 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      gsap.to(".bg-parallax-glow", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
        y: 70,
        opacity: 0.6,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-parchment-100/70 via-white to-parchment-100/50 py-28"
    >
      <div
        className="bg-parallax-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="bg-parallax-glow pointer-events-none absolute bottom-0 right-10 h-80 w-80 rounded-full bg-crimson-500/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div ref={headerRef} className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Eyebrow>The Academic Journey</Eyebrow>
            <span className="inline-flex items-center gap-1 rounded-full border border-gold-400/30 bg-gold-100/50 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-gold-700">
              <Sparkles size={12} className="text-gold-500" />
              NURSERY TO CLASS VIII
            </span>
          </div>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-900 sm:text-5xl">
            Four unified stages,{" "}
            <span className="italic text-crimson-600">one continuous path</span>.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
            Every chapter at Hillwoods Academy Saket Nagar builds seamlessly
            upon the last. We guide children from playful initial wonders into
            confident, intellectually rigorous, and socially conscious young
            learners.
          </p>
        </div>

        <div className="relative mt-16 hidden lg:block">
          <div className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-navy-900/10" />
          <div
            ref={lineRef}
            className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-gold-500 via-crimson-500 to-gold-400"
          />
          <div className="relative flex justify-between">
            {JOURNEY_STAGES.map((stage, idx) => {
              const meta = JOURNEY_META[idx];
              const isActive = activeIndex === idx;
              return (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold transition-all duration-300",
                      isActive
                        ? "border-gold-500 bg-navy-900 text-gold-300 shadow-md shadow-gold-500/20"
                        : "border-navy-900/15 bg-white text-ink-700 group-hover:border-gold-500/60 group-hover:text-navy-900"
                    )}
                  >
                    {meta.step}
                  </motion.div>
                  <span className="mt-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500 transition-colors group-hover:text-navy-900">
                    {stage.range}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {JOURNEY_STAGES.map((stage, idx) => {
            const Icon = JOURNEY_ICONS[stage.icon];
            const meta = JOURNEY_META[idx];
            const isActive = activeIndex === idx;

            return (
              <div
                key={stage.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="h-full"
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className={cn(
                    "notch-corner card-shine group relative flex h-full flex-col justify-between overflow-hidden border bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-navy-900/8",
                    isActive
                      ? "border-gold-500/80 ring-1 ring-gold-400/40"
                      : "border-navy-900/10 hover:border-gold-400/60"
                  )}
                >
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-28 bg-gradient-to-b opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                      meta.accentColor
                    )}
                  />

                  <div>
                    <div className="relative flex items-center justify-between">
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.1 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 15,
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-lg bg-parchment-100/80 text-crimson-600 transition-colors group-hover:bg-navy-900 group-hover:text-gold-300"
                      >
                        <Icon size={24} strokeWidth={2} />
                      </motion.div>

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                            meta.badgeBg
                          )}
                        >
                          {meta.ageRange}
                        </span>
                        <span className="font-mono text-xs font-semibold text-navy-900/40">
                          {meta.step}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                      {stage.range}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-navy-900 transition-colors group-hover:text-crimson-600">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-700">
                      {stage.description}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-navy-900/5 pt-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                        Focus Areas
                      </p>
                      <ul className="space-y-1.5">
                        {meta.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-xs text-ink-700"
                          >
                            <CheckCircle2
                              size={13}
                              className="shrink-0 text-gold-600 transition-colors group-hover:text-crimson-500"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-navy-900/5 pt-4">
                    <Link
                      to="/academics"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-navy-900 transition-colors group-hover:text-crimson-600"
                    >
                      <span>Explore Curriculum</span>
                      <motion.span
                        animate={{ x: isActive ? 4 : 0 }}
                        transition={{
                          repeat: isActive ? Infinity : 0,
                          repeatType: "reverse",
                          duration: 0.6,
                        }}
                      >
                        <ChevronRight size={14} />
                      </motion.span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-col items-center justify-between gap-4 rounded-xl border border-gold-400/25 bg-navy-950 px-6 py-5 text-parchment-50 shadow-lg sm:flex-row sm:px-8"
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-parchment-50">
                Unsure which program is right for your child&apos;s enrollment
                age?
              </p>
              <p className="text-xs text-parchment-50/70">
                Our Saket Nagar 3rd Branch admissions counselors are available
                Monday through Saturday.
              </p>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              to="/admissions"
              className="inline-block shrink-0 rounded-full border border-gold-400/40 bg-gold-500 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-navy-950 transition-all hover:bg-gold-400 hover:shadow-md"
            >
              Admissions Guide
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function BranchesSection() {
  return (
    <section
      id="branches"
      className="relative scroll-mt-20 bg-parchment-100/60 py-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <FloatingOrb className="absolute -top-32 right-10 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
        <FloatingOrb
          delay={2}
          className="absolute -bottom-32 left-10 h-96 w-96 rounded-full bg-crimson-500/5 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <Eyebrow tone="crimson" align="center">
            School Network &amp; Campuses
          </Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
              Saket Nagar 3rd Branch &amp; Network
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-700 sm:text-lg">
              Anchored by our Saket Nagar (3rd Branch) campus, Hillwoods Academy
              extends quality English-medium education from Nursery to Class
              VIII across three trusted locations in Deoria.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {BRANCHES.map((branch, idx) => (
            <Reveal key={branch.id} delay={idx * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={cn(
                  "card-shine relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-white p-7 shadow-md transition-shadow duration-300 hover:shadow-2xl",
                  branch.isMain
                    ? "border-gold-400/60 ring-2 ring-gold-400/20"
                    : "border-navy-900/10 hover:border-crimson-400/40"
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider",
                        branch.isMain
                          ? "border border-gold-400/40 bg-gold-500/15 text-gold-700"
                          : branch.badge.includes("Heritage")
                          ? "border border-crimson-200 bg-crimson-50 text-crimson-600"
                          : "border border-navy-900/15 bg-navy-900/10 text-navy-800"
                      )}
                    >
                      <School size={12} />
                      {branch.badge}
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-400">
                      {branch.branchNumber}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-2xl font-bold text-navy-950">
                      {branch.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-crimson-600">
                      <MapPin size={13} className="shrink-0" />
                      <span>{branch.locality}</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-700">
                      {branch.description}
                    </p>
                  </div>

                  <div className="mt-6 rounded-2xl border border-navy-900/6 bg-parchment-50/80 p-4 text-xs text-ink-800">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={16}
                        className="mt-0.5 shrink-0 text-gold-600"
                      />
                      <div>
                        <span className="font-semibold text-navy-950">
                          Address:{" "}
                        </span>
                        <span>{branch.address}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-navy-900/8 pt-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                      Key Features
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs text-navy-900">
                      {branch.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <CheckCircle2
                            size={14}
                            className="shrink-0 text-emerald-600"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-navy-900/8 pt-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
                    Contact &amp; Helplines
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {branch.contactNumbers.map((c) => (
                      <a
                        key={c.phone}
                        href={`tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-navy-900/10 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-navy-900 shadow-xs transition-colors hover:border-gold-500 hover:bg-gold-500/10 hover:text-navy-950"
                      >
                        <Phone size={12} className="text-crimson-600" />
                        <span>{c.phone}</span>
                      </a>
                    ))}
                  </div>

                  {branch.email && (
                    <div className="mt-3">
                      <a
                        href={`mailto:${branch.email}`}
                        className="inline-flex items-center gap-1.5 text-xs text-ink-600 hover:text-crimson-600"
                      >
                        <Mail size={13} className="text-gold-600" />
                        <span>{branch.email}</span>
                      </a>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      to="/admissions"
                      className={buttonClasses(
                        "primary",
                        "w-full justify-center py-2.5 text-xs"
                      )}
                    >
                      Inquire for this Branch
                    </Link>
                    {branch.website && (
                      <a
                        href={branch.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClasses(
                          "outline-dark",
                          "w-full justify-center py-2.5 text-xs"
                        )}
                      >
                        <span>Visit Branch Website</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoTabsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "School Overview", icon: BookOpen },
    { id: "curriculum", label: "Curriculum & Subjects", icon: GraduationCap },
    { id: "levels", label: "Levels of Schooling", icon: Users },
    { id: "admissions", label: "Admission & Inclusivity", icon: Star },
    { id: "hours", label: "Hours & Operations", icon: Clock },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-parchment-50 via-white to-parchment-100/60 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-crimson-500/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Eyebrow tone="crimson" align="center">
            {SCHOOL.locality} (3rd Branch), {SCHOOL.city}
          </Eyebrow>

          <Reveal delay={0.05}>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-50/70 px-4 py-1.5 shadow-sm">
              <div className="flex items-center text-gold-500">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={15}
                    className={
                      idx === 4
                        ? "fill-gold-400/50 text-gold-500"
                        : "fill-gold-500 text-gold-500"
                    }
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-navy-950">
                {SCHOOL_INFO.rating} / 5.0 Rating
              </span>
              <span className="text-xs text-ink-500">· Trusted in Deoria</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
              Essential information &amp; academic standards at Hillwoods
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 max-w-2xl text-base text-ink-700 sm:text-lg">
              Everything you need to know about our Saket Nagar 3rd Branch CBSE
              curriculum, schooling levels, fair admission process, campus
              hours, and student-first environment.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          <div
            role="tablist"
            aria-label="School information categories"
            className="flex flex-wrap items-center justify-center gap-2 border-b border-navy-900/10 pb-4"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                    isSelected
                      ? "text-parchment-50"
                      : "border border-navy-900/5 bg-white/80 text-ink-700 hover:bg-parchment-100 hover:text-navy-900"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="info-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-navy-900 shadow-md shadow-navy-900/15"
                    />
                  )}
                  <Icon
                    size={16}
                    className={cn(
                      "relative z-10",
                      isSelected ? "text-gold-300" : "text-ink-500"
                    )}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-8 rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:grid-cols-3 lg:p-12"
                >
                  <div className="space-y-6 lg:col-span-2">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-500">
                      <Sparkles size={15} />
                      Institutional Overview
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                      A leading center of educational excellence in{" "}
                      {SCHOOL.locality}
                    </h3>
                    <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
                      {SCHOOL_INFO.overview}
                    </p>
                    <div className="grid gap-4 border-t border-navy-900/8 pt-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-navy-900/5 bg-parchment-50/70 p-4">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                          <CheckCircle2 size={17} className="text-gold-500" />
                          Comprehensive Education
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                          Holistic curriculum balancing intellectual rigor,
                          creative arts, and physical education.
                        </p>
                      </div>
                      <div className="rounded-xl border border-navy-900/5 bg-parchment-50/70 p-4">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                          <ShieldCheck size={17} className="text-gold-500" />
                          Structured Governance
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                          Clear academic discipline and effective administrative
                          management.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-7 text-parchment-50">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-widest text-gold-300">
                          Reputation
                        </span>
                        <div className="flex items-center gap-1 text-gold-400">
                          <Star size={14} className="fill-gold-400" />
                          <span className="font-mono text-xs font-semibold">
                            {SCHOOL_INFO.rating}
                          </span>
                        </div>
                      </div>
                      <h4 className="mt-4 font-display text-xl font-semibold text-parchment-50">
                        Strong standing in {SCHOOL.city}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-parchment-50/70">
                        Recognized by parents and students across{" "}
                        {SCHOOL.state} for dedicated educators, individual care,
                        and consistent academic outcomes.
                      </p>
                    </div>

                    <div className="mt-8 space-y-3 border-t border-parchment-50/15 pt-6">
                      <div className="flex items-center gap-3 text-xs text-parchment-50/80">
                        <MapPin size={16} className="shrink-0 text-gold-400" />
                        <span>{SCHOOL.fullAddress}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-parchment-50/80">
                        <Clock size={16} className="shrink-0 text-gold-400" />
                        <span>Mon – Sat: 7:00 AM – 3:00 PM</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "curriculum" && (
                <motion.div
                  key="curriculum"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:p-12"
                >
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-500">
                      <GraduationCap size={15} />
                      Curriculum &amp; Medium of Instruction
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                      Well-rounded CBSE education designed for future success
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
                      {SCHOOL_INFO.curriculum}
                    </p>
                  </div>

                  <div className="mt-10 grid gap-6 sm:grid-cols-3">
                    <div className="rounded-2xl border border-navy-900/8 bg-parchment-50/50 p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-500/10 text-crimson-600">
                        <BookOpen size={22} />
                      </div>
                      <h4 className="mt-4 font-display text-lg font-semibold text-navy-900">
                        Core Academic Subjects
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-600">
                        In-depth conceptual learning in Mathematics, Sciences,
                        Social Sciences, and Languages with hands-on practice.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-navy-900/8 bg-parchment-50/50 p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600">
                        <Sparkles size={22} />
                      </div>
                      <h4 className="mt-4 font-display text-lg font-semibold text-navy-900">
                        Visual &amp; Performing Arts
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-600">
                        Creative exploration across drawing, painting, classical
                        and vocal music, drama, and cultural expression.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-navy-900/8 bg-parchment-50/50 p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900/10 text-navy-900">
                        <Trophy size={22} />
                      </div>
                      <h4 className="mt-4 font-display text-lg font-semibold text-navy-900">
                        Physical Education &amp; Sports
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-600">
                        Structured fitness regimens, team sports, sportsmanship,
                        and inter-school athletic competitions.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "levels" && (
                <motion.div
                  key="levels"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:p-12"
                >
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-500">
                      <Users size={15} />
                      Level of Schooling at Saket Nagar (3rd Branch)
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                      Catering from early childhood through middle school
                    </h3>
                    <p className="mt-3 text-base text-ink-700">
                      Our continuous learning framework ensures seamless
                      transition between early childhood discovery, primary
                      grounding, and middle school mastery.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {SCHOOL_INFO.levelsOfSchooling.map((lvl, idx) => (
                      <div
                        key={lvl.title}
                        className="relative rounded-2xl border border-navy-900/8 bg-gradient-to-br from-white to-parchment-50/60 p-7 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-crimson-500">
                            Stage 0{idx + 1}
                          </span>
                          <span className="rounded-full bg-gold-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-navy-900">
                            {lvl.range}
                          </span>
                        </div>
                        <h4 className="mt-4 font-display text-xl font-semibold text-navy-950">
                          {lvl.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-ink-700">
                          {lvl.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "admissions" && (
                <motion.div
                  key="admissions"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:p-12"
                >
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-500">
                      <Star size={15} />
                      Admission Data &amp; Contact Guidance
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                      Fair, transparent selection with commitment to inclusivity
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">
                      {SCHOOL_INFO.admissions.description}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-600">
                      {SCHOOL_INFO.admissions.guidance}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-navy-900/8 bg-parchment-50 p-5">
                      <span className="font-mono text-xs font-semibold uppercase text-gold-600">
                        Inclusivity
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold text-navy-900">
                        Welcoming Diverse Backgrounds
                      </h4>
                      <p className="mt-1 text-xs text-ink-600">
                        Committed to celebrating cultural diversity and equal
                        opportunity for every applicant.
                      </p>
                    </div>
                    <div className="rounded-xl border border-navy-900/8 bg-parchment-50 p-5">
                      <span className="font-mono text-xs font-semibold uppercase text-gold-600">
                        Transparency
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold text-navy-900">
                        Clear Fee &amp; Document Policy
                      </h4>
                      <p className="mt-1 text-xs text-ink-600">
                        Transparent fee schedule, required document lists, and
                        straightforward enrollment steps.
                      </p>
                    </div>
                    <div className="rounded-xl border border-navy-900/8 bg-parchment-50 p-5">
                      <span className="font-mono text-xs font-semibold uppercase text-gold-600">
                        Assistance
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold text-navy-900">
                        Saket Nagar Helpdesk
                      </h4>
                      <p className="mt-1 text-xs text-ink-600">
                        Visit our Saket Nagar 3rd Branch campus office or
                        contact us via official email and phone.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "hours" && (
                <motion.div
                  key="hours"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:p-12"
                >
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-500">
                        <Clock size={15} />
                        Hours of Operation
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                        Regular school &amp; administrative schedule
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-700">
                        Hillwoods Academy Saket Nagar operates on a structured
                        schedule that accommodates students&apos; varied
                        commitments while ensuring academic excellence and
                        safety.
                      </p>

                      <div className="mt-6 rounded-2xl border border-navy-900/8 bg-parchment-50/70 p-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/20 text-gold-700">
                            <Clock size={20} />
                          </div>
                          <div>
                            <span className="font-mono text-xs uppercase tracking-wider text-ink-500">
                              Official Campus Hours
                            </span>
                            <div className="text-base font-semibold text-navy-950">
                              Monday – Saturday: 7:00 AM – 3:00 PM
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 border-t border-navy-900/8 pt-4 text-xs text-ink-600">
                          <strong>Sunday:</strong> Closed for regular classes
                          and administrative visits.
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-navy-900/8 bg-white p-6 shadow-xs">
                      <h4 className="mb-4 font-display text-base font-semibold text-navy-900">
                        Weekly Operating Timetable
                      </h4>
                      <ul className="divide-y divide-navy-900/8">
                        {WEEKLY_TIMETABLE.map((row) => (
                          <li
                            key={row.day}
                            className="flex items-center justify-between py-2.5 text-sm"
                          >
                            <span className="font-medium text-navy-900">
                              {row.day}
                            </span>
                            <span
                              className={cn(
                                "rounded-md border px-2.5 py-1 font-mono text-xs font-semibold",
                                row.isOpen
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border-rose-200 bg-rose-50 text-rose-700"
                              )}
                            >
                              {row.hours}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-20 border-t border-navy-900/10 pt-16">
          <div className="flex flex-col items-center text-center">
            <Eyebrow tone="gold" align="center">
              Questions &amp; Answers
            </Eyebrow>
            <h3 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              Frequently Asked Questions
            </h3>
            <p className="mt-3 max-w-xl text-sm text-ink-700">
              Clear answers to the most common queries regarding Hillwoods
              Academy Saket Nagar (3rd Branch), operating hours, admissions, and
              curriculum.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-navy-900/8 bg-white shadow-xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left transition-colors hover:text-crimson-600"
                  >
                    <span className="flex items-center gap-3 font-display text-base font-semibold text-navy-950 sm:text-lg">
                      <span className="font-mono text-xs text-gold-500">
                        0{idx + 1}.
                      </span>
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-ink-400"
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-navy-900/6 px-6 pt-4 pb-6 text-sm leading-relaxed text-ink-700"
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Eyebrow align="center">Voices From Hillwoods</Eyebrow>
      <Reveal delay={0.05}>
        <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
          What our families say
        </h2>
      </Reveal>

      <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <StaggerItem key={t.name}>
            <motion.div
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 350, damping: 22 }}
              className="card-shine flex h-full flex-col rounded-2xl border border-navy-900/8 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gold-400/50 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <Quote className="text-gold-500" size={26} strokeWidth={1.5} />
              <p className="mt-5 flex-1 text-[15px] leading-relaxed text-ink-700">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-navy-900/8 pt-4">
                <p className="font-display text-base font-semibold text-navy-900">
                  {t.name}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-500">
                  {t.role}
                </p>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

export default function HomePage() {
  usePageTitle(
    `${SCHOOL.name} — ${SCHOOL.branchName} | Dedicated to Excellence Since ${SCHOOL.founded}`
  );

  return (
    <PageTransition>
      <HeroSection />
      <StatsBar />
      <MarqueeTicker />
      <NoticeBoardSection />
      <PurposeSection />
      <AcademicJourneySection />
      <BranchesSection />
      <InfoTabsAndFaqSection />
      <TestimonialsSection />
      <CtaBand
        eyebrow="Admissions Open"
        title="Give your child a place they'll be proud to call school."
        description="Seats at Hillwoods Academy Saket Nagar (3rd Branch) are filling up for the new academic session. Start an inquiry today and our admissions team will walk you through every step."
        buttonLabel="Start Your Inquiry"
        buttonTo="/admissions"
      />
    </PageTransition>
  );
}
