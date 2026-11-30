import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { CtaBand, PageBanner } from "../components/Layout";
import { PageTransition, usePageTitle } from "../components/Motion";
import { cn } from "../components/ui";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, SCHOOL } from "../data/school";

function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(null);

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const goNext = () => {
    if (!active) return;
    const nextIdx =
      (items.findIndex((x) => x.id === active.id) + 1) % items.length;
    setActive(items[nextIdx]);
  };

  const goPrev = () => {
    if (!active) return;
    const prevIdx =
      (items.findIndex((x) => x.id === active.id) - 1 + items.length) %
      items.length;
    setActive(items[prevIdx]);
  };

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {GALLERY_CATEGORIES.map((cat) => {
          const isSelected = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "relative cursor-pointer rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200",
                isSelected
                  ? "border-crimson-500 text-parchment-50"
                  : "border-navy-900/15 bg-white text-navy-800 hover:border-crimson-400 hover:text-crimson-500"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-crimson-500 shadow-md shadow-crimson-500/20"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(item)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-950 shadow-md transition-shadow duration-300 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                <img
                  src={item.src}
                  loading="lazy"
                  alt={item.title || item.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-navy-950/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-300 backdrop-blur-sm">
                  {item.category}
                </span>
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-900/60 text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={14} />
                </div>
              </div>

              <figcaption className="p-4 sm:p-5">
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-50/75">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-navy-950 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-navy-900/80 text-white transition-colors hover:bg-crimson-600"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-navy-900/80 text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-navy-900/80 text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
                    aria-label="Next"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              <div className="flex max-h-[70vh] items-center justify-center bg-black/40">
                <img
                  src={active.src}
                  alt={active.title || active.caption}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="border-t border-white/10 bg-navy-900/90 p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-gold-300">
                    {active.category}
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    {items.findIndex((i) => i.id === active.id) + 1} /{" "}
                    {items.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {active.title}
                </h3>
                <p className="mt-1 text-sm text-parchment-50/80">
                  {active.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GalleryPage() {
  usePageTitle(`Gallery | ${SCHOOL.name} — ${SCHOOL.branchName}`);

  return (
    <PageTransition>
      <PageBanner
        eyebrow="Campus Life"
        title="Gallery"
        description="A look at everyday life across Hillwoods Academy — Saket Nagar classrooms, annual sports meets, celebrations, and student activities."
      />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <GalleryGrid />
      </section>

      <CtaBand
        eyebrow="Come See For Yourself"
        title="Pictures only tell half the story."
        description="Schedule a visit to Hillwoods Academy Saket Nagar (3rd Branch) and experience our campus in person."
        buttonLabel="Schedule a Visit"
        buttonTo="/admissions"
      />
    </PageTransition>
  );
}
