import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Cpu,
  Monitor,
  Palette,
  Sparkles,
  Trophy,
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
  ACADEMIC_STAGES,
  CAMPUS_FACILITIES,
  SCHOOL,
  SCHOOL_INFO,
} from "../data/school";

const FACILITY_ICONS = {
  Monitor,
  Trophy,
  Award,
  Palette,
  Cpu,
  BookOpen,
};

export default function AcademicsPage() {
  usePageTitle(`Academics | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  return (
    <PageTransition>
      <PageBanner
        eyebrow="CBSE Curriculum"
        title="Academics at Hillwoods"
        description="A well-rounded CBSE-based education at our Saket Nagar (3rd Branch) campus in Deoria, balancing core academic subjects, creative arts, and physical education."
      />

      <section className="mx-auto max-w-7xl px-5 pt-16 pb-8 lg:px-8">
        <div className="rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm lg:p-12">
          <Eyebrow tone="crimson">Curriculum &amp; Medium of Instruction</Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
              Equipping every student for academic excellence and future success
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-700 sm:text-lg">
              {SCHOOL_INFO.curriculum}
            </p>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-3">
            <StaggerItem>
              <motion.div
                whileHover={{ y: -5 }}
                className="card-shine h-full rounded-2xl border border-navy-900/8 bg-parchment-50/60 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-500/10 text-crimson-600">
                  <BookOpen size={22} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                  Academic Subjects
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-600">
                  Rigorous conceptual grounding in Sciences, Mathematics, Social
                  Studies, and English/Hindi languages.
                </p>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -5 }}
                className="card-shine h-full rounded-2xl border border-navy-900/8 bg-parchment-50/60 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600">
                  <Sparkles size={22} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                  Creative Arts &amp; Expression
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-600">
                  Developing creative thinking through visual arts, performing
                  arts, drama, and vocal/instrumental music.
                </p>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -5 }}
                className="card-shine h-full rounded-2xl border border-navy-900/8 bg-parchment-50/60 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900/10 text-navy-900">
                  <Trophy size={22} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                  Physical Education &amp; Fitness
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-600">
                  Daily sports, competitive team games, motor coordination, and
                  personal wellness programs.
                </p>
              </motion.div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Eyebrow>Three Academic Stages</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            A curriculum designed from Nursery to Class VIII.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ACADEMIC_STAGES.map((item, idx) => (
            <Reveal key={item.stage} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="card-shine h-full rounded-2xl border border-navy-900/8 bg-white p-6 transition-all duration-300 hover:border-gold-400/50 hover:shadow-lg hover:shadow-navy-900/5"
              >
                <span className="font-mono text-xs text-gold-600">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
                  {item.stage}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-crimson-500">
                  {item.grades}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {item.focus}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-950 py-24 text-parchment-50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Eyebrow tone="gold" align="center">
            Core Facilities &amp; Student Life
          </Eyebrow>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-4 max-w-2xl text-center font-display text-4xl font-semibold text-parchment-50 sm:text-5xl">
              Nurturing Mind, Body &amp; Creative Expression
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-parchment-50/70 sm:text-base">
              At Hillwoods Academy Saket Nagar (3rd Branch), every child
              benefits from practical computer training, dedicated physical
              play, grand sports events, and vibrant festive celebrations.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/20 text-gold-300">
                  <Monitor size={24} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Modern Computer Lab
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-parchment-50/75">
                  Dedicated computer laboratory with modern systems, digital
                  literacy modules, and practical coding exercises.
                </p>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-500/20 text-crimson-400">
                  <Trophy size={24} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Daily Games Period
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-parchment-50/75">
                  Structured games periods every day instilling sportsmanship,
                  physical fitness, motor agility, and teamwork.
                </p>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
                  <Award size={24} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Annual Sports Meet
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-parchment-50/75">
                  Grand annual sports meet &ldquo;Udaan&rdquo; held at the
                  Sports Stadium with track &amp; field races, parades, and
                  medals.
                </p>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
                  <Palette size={24} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Festive Events
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-parchment-50/75">
                  Joyful celebration of Independence Day, Republic Day, cultural
                  festivals, science exhibitions, and summer camps.
                </p>
              </motion.div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Eyebrow>Beyond the Classroom</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Facilities built for hands-on learning.
          </h2>
        </Reveal>

        <div className="mt-14">
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_FACILITIES.map((fac) => {
              const Icon = FACILITY_ICONS[fac.icon] || BookOpen;
              return (
                <StaggerItem key={fac.title}>
                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ type: "spring", stiffness: 340, damping: 22 }}
                    className="notch-corner card-shine group h-full border border-navy-900/8 bg-white p-7 transition-shadow duration-300 hover:border-gold-400/50 hover:shadow-xl hover:shadow-navy-900/5"
                  >
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.12 }}
                      className="inline-block"
                    >
                      <Icon
                        className="text-crimson-500"
                        size={26}
                        strokeWidth={1.75}
                      />
                    </motion.div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 transition-colors group-hover:text-crimson-600">
                      {fac.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">
                      {fac.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        eyebrow="See It Yourself"
        title="The best way to understand our academics is to walk the halls."
        description="Book a tour at Hillwoods Academy Saket Nagar (3rd Branch) and experience our classrooms before you decide."
        buttonLabel="Book a Campus Visit"
        buttonTo="/admissions"
      />
    </PageTransition>
  );
}
