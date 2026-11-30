import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Menu, MessageCircle, Phone, X } from "lucide-react";
import { NAV_LINKS, SCHOOL } from "../data/school";
import { FloatingOrb, Reveal } from "./Motion";
import { buttonClasses, cn, LaurelOrnament } from "./ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!progressRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleX: self.progress });
          }
        },
      });
    });
    return () => ctx.revert();
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleHashLink = (e, to) => {
    const [, hash] = to.split("#");
    if (!hash) return;
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 140);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full backdrop-blur transition-all duration-300",
        scrolled
          ? "bg-navy-950/95 py-2 shadow-lg shadow-navy-950/20"
          : "bg-navy-950/70 py-3"
      )}
    >
      <div
        ref={progressRef}
        className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] w-full origin-left bg-gradient-to-r from-gold-500 via-crimson-500 to-gold-400 shadow-[0_0_8px_rgba(217,181,99,0.5)]"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <motion.img
            whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
            transition={{ duration: 0.45 }}
            src="/logo.png"
            alt={`${SCHOOL.name} crest`}
            className="h-12 w-12 shrink-0 object-contain lg:h-14 lg:w-14"
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-lg font-semibold tracking-wide text-parchment-50 transition-colors group-hover:text-gold-200">
              {SCHOOL.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
              {SCHOOL.branchName}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) =>
            item.to.includes("#") ? (
              <a
                key={item.label}
                href={item.to}
                onClick={(e) => handleHashLink(e, item.to)}
                className="link-underline font-mono text-xs font-medium uppercase tracking-[0.15em] text-parchment-50/85 transition-colors hover:text-gold-300"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "link-underline font-mono text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:text-gold-300",
                    isActive ? "text-gold-300" : "text-parchment-50/85"
                  )
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="hidden lg:block"
        >
          <Link to="/admissions" className={buttonClasses("primary")}>
            Apply Now
          </Link>
        </motion.div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="cursor-pointer text-parchment-50 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-parchment-50/10 lg:hidden"
          >
            <nav
              className="flex flex-col gap-1 px-5 py-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item, idx) =>
                item.to.includes("#") ? (
                  <motion.a
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    href={item.to}
                    onClick={(e) => handleHashLink(e, item.to)}
                    className="rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.15em] text-parchment-50/85 transition-colors hover:bg-parchment-50/5 hover:text-gold-300"
                  >
                    {item.label}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "block rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:bg-parchment-50/5 hover:text-gold-300",
                          isActive ? "text-gold-300" : "text-parchment-50/85"
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                )
              )}
              <Link
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                className={buttonClasses("primary", "mt-3 w-full")}
              >
                Apply Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashLink = (e, to) => {
    const [, hash] = to.split("#");
    if (!hash) return;
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 140);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy-950 text-parchment-50/80">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="group flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg shadow-black/30 ring-2 ring-gold-400/40 transition-transform duration-200 group-hover:scale-105">
                <img
                  src="/logo.png"
                  alt={`${SCHOOL.name} crest`}
                  className="h-full w-full object-contain"
                />
              </div>
              <span>
                <span className="block font-display text-lg font-semibold text-parchment-50">
                  {SCHOOL.name}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
                  {SCHOOL.branchName}
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-parchment-50/60">
              Hillwoods Academy Saket Nagar (3rd Branch) in {SCHOOL.city},{" "}
              {SCHOOL.state} — educating students from Nursery to Class VIII
              with modern care since {SCHOOL.founded}.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                href={SCHOOL.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Hillwoods Academy on Instagram"
                className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:shadow-lg hover:shadow-rose-500/25"
                title="Instagram: @hillwoodsacademy"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                href={SCHOOL.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Hillwoods Academy on Facebook"
                className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:bg-[#1877F2] hover:shadow-lg hover:shadow-[#1877F2]/30"
                title="Facebook: Hillwoods Academy Deoria"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                href={SCHOOL.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Hillwoods Academy Saket Nagar on WhatsApp"
                className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:bg-[#25D366] hover:shadow-lg hover:shadow-[#25D366]/30"
                title="WhatsApp: Chat with Saket Nagar 3rd Branch"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.33C9.33 7.33 9.03 7.41 8.78 7.68C8.53 7.95 7.85 8.59 7.85 9.89C7.85 11.19 8.8 12.44 8.93 12.62C9.06 12.8 10.76 15.43 13.37 16.55C14 16.82 14.49 16.98 14.88 17.11C15.5 17.31 16.07 17.28 16.52 17.21C17.02 17.14 18.06 16.58 18.28 15.97C18.5 15.35 18.5 14.82 18.43 14.71C18.36 14.6 18.19 14.54 17.92 14.41C17.65 14.28 16.37 13.65 16.14 13.56C15.91 13.47 15.74 13.43 15.57 13.69C15.4 13.95 14.92 14.54 14.77 14.71C14.63 14.88 14.48 14.9 14.21 14.77C13.94 14.64 13.09 14.36 12.07 13.45C11.28 12.75 10.74 11.88 10.6 11.62C10.45 11.36 10.58 11.22 10.72 11.08C10.84 10.96 11 10.75 11.13 10.59C11.26 10.43 11.31 10.32 11.4 10.14C11.49 9.96 11.44 9.81 11.37 9.68C11.3 9.55 10.72 8.12 10.47 7.54C10.24 6.97 10 7.05 9.83 7.04C9.67 7.03 9.53 7.03 9.53 7.33Z" />
                </svg>
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  {item.to.includes("#") ? (
                    <a
                      href={item.to}
                      onClick={(e) => handleHashLink(e, item.to)}
                      className="link-underline text-sm text-parchment-50/70 transition-colors hover:text-parchment-50"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="link-underline text-sm text-parchment-50/70 transition-colors hover:text-parchment-50"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
              Saket Nagar &amp; Network
            </h3>
            <ul className="mt-5 space-y-4 text-xs text-parchment-50/70">
              <li className="space-y-1 border-b border-white/5 pb-2">
                <span className="font-semibold text-white">
                  3rd Branch (Featured): Saket Nagar
                </span>
                <div className="flex items-center gap-2 text-gold-400">
                  <Phone size={13} />
                  <span>+91 77030 17200 / 8601007103</span>
                </div>
              </li>
              <li className="space-y-1 border-b border-white/5 pb-2">
                <span className="font-semibold text-white">
                  Branch 1 (Main): C.C. Road (Uma Nagar)
                </span>
                <div className="flex items-center gap-2 text-gold-400">
                  <Phone size={13} />
                  <span>+91 77030 17100 / 17200</span>
                </div>
              </li>
              <li className="space-y-1">
                <span className="font-semibold text-white">
                  Branch 2: M. S. Academy, Musaila Khurd
                </span>
                <div className="flex items-center gap-2 text-gold-400">
                  <Phone size={13} />
                  <span>+91 94530 17200</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
              Admissions
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-parchment-50/70">
              Inquiries for the new session at Saket Nagar (3rd Branch) are open.
              Start your child&apos;s journey with Hillwoods today.
            </p>
            <Link
              to="/admissions"
              className="link-underline mt-4 inline-block text-sm font-semibold text-gold-300"
            >
              Begin an inquiry →
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-parchment-50/10 pt-8 text-xs text-parchment-50/60 lg:flex-row">
          <span>
            © {new Date().getFullYear()} {SCHOOL.name} — {SCHOOL.branchName}. All
            rights reserved.
          </span>

          <span className="flex items-center gap-3 text-gold-400">
            <LaurelOrnament />
            <span className="font-mono uppercase tracking-[0.2em]">
              Est. {SCHOOL.founded} · {SCHOOL.locality}, {SCHOOL.city}
            </span>
            <LaurelOrnament flip />
          </span>
        </div>
      </div>
    </footer>
  );
}

export function PageBanner({ eyebrow, title, description }) {
  return (
    <section className="crest-stripes relative overflow-hidden bg-navy-950 pb-20 pt-28 lg:pb-24 lg:pt-36">
      <FloatingOrb
        delay={0}
        className="pointer-events-none absolute -top-24 right-12 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
      />
      <FloatingOrb
        delay={2}
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-crimson-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-gold-300"
        >
          <LaurelOrnament />
          <span>{eyebrow}</span>
          <LaurelOrnament flip />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 font-display text-5xl font-semibold text-parchment-50 sm:text-6xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-parchment-50/70"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonTo,
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <FloatingOrb
        delay={0}
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson-500/15 blur-3xl"
      />
      <FloatingOrb
        delay={1.5}
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
        <Reveal>
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-gold-300">
            <LaurelOrnament />
            <span>{eyebrow}</span>
            <LaurelOrnament flip />
          </div>
          <h2 className="mt-5 font-display text-4xl font-semibold text-parchment-50 sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-parchment-50/70">
            {description}
          </p>
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-9 inline-block"
          >
            <Link to={buttonTo} className={buttonClasses("primary")}>
              {buttonLabel}
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function FloatingQuickActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-400/40 bg-navy-950/90 text-gold-300 shadow-lg backdrop-blur-md transition-colors hover:bg-navy-900"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        href={SCHOOL.socials.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-[#25D366]/30 transition-shadow hover:shadow-2xl"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">Admissions Chat</span>
      </motion.a>
    </div>
  );
}

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-parchment-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingQuickActions />
    </div>
  );
}
