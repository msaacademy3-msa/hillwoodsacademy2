import { motion } from "framer-motion";

export function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

const BASE_BTN =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-out cursor-pointer";

const VARIANT_CLASSES = {
  primary:
    "bg-crimson-500 text-parchment-50 hover:bg-crimson-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-crimson-500/25 active:translate-y-0",
  "outline-light":
    "border border-parchment-50/40 text-parchment-50 hover:bg-parchment-50 hover:text-navy-900 hover:-translate-y-0.5",
  "outline-dark":
    "border border-navy-800/25 text-navy-800 hover:bg-navy-800 hover:text-parchment-50 hover:-translate-y-0.5",
  "ghost-dark": "text-navy-800 hover:text-crimson-500",
  "ghost-light": "text-parchment-50/90 hover:text-gold-300",
};

export function buttonClasses(variant = "primary", extra) {
  return cn(BASE_BTN, VARIANT_CLASSES[variant], extra);
}

export function LaurelOrnament({ flip = false, className }) {
  const leaves = [
    [6, 18, -20],
    [11, 15.5, -8],
    [15.5, 12.5, 4],
    [19, 9, 16],
    [21.5, 5.5, 30],
  ];

  return (
    <svg
      viewBox="0 0 60 24"
      className={cn("h-4 w-10", flip && "scale-x-[-1]", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 20C14 20 20 14 22 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {leaves.map(([cx, cy, angle], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx="4.2"
          ry="2.1"
          transform={`rotate(${angle} ${cx} ${cy})`}
          fill="currentColor"
          opacity={0.85 - idx * 0.06}
        />
      ))}
    </svg>
  );
}

const EYEBROW_TONES = {
  gold: "text-gold-600",
  crimson: "text-crimson-500",
  parchment: "text-gold-300",
};

export function Eyebrow({ children, align = "left", tone = "gold", className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em]",
        EYEBROW_TONES[tone],
        align === "center" && "justify-center",
        className
      )}
    >
      <LaurelOrnament />
      <span>{children}</span>
      <LaurelOrnament flip />
    </motion.div>
  );
}
