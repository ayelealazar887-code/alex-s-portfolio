"use client";

import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/motion";
import { motion } from "motion/react";
import {
  siCplusplus,
  siDocker,
  siExpo,
  siExpress,
  siGit,
  siGo,
  siJavascript,
  siLinux,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

interface TechItem {
  name: string;
  category: string;
  icon?: SimpleIcon;
  colorOverride?: string;
  monogram?: string;
}

const ROW_ONE: TechItem[] = [
  { name: "Go", category: "Backend", icon: siGo },
  { name: "Node.js", category: "Backend", icon: siNodedotjs },
  { name: "NestJS", category: "Backend", icon: siNestjs },
  {
    name: "Express.js",
    category: "Backend",
    icon: siExpress,
    colorOverride: "#FFFFFF",
  },
  { name: "Python", category: "Backend", icon: siPython },
  { name: "C++", category: "Backend", icon: siCplusplus },
  { name: "TypeScript", category: "Frontend", icon: siTypescript },
  { name: "JavaScript", category: "Frontend", icon: siJavascript },
  { name: "React", category: "Frontend", icon: siReact },
  {
    name: "Next.js",
    category: "Frontend",
    icon: siNextdotjs,
    colorOverride: "#FFFFFF",
  },
  { name: "Tailwind CSS", category: "Frontend", icon: siTailwindcss },
];

const ROW_TWO: TechItem[] = [
  {
    name: "Expo",
    category: "Mobile",
    icon: siExpo,
    colorOverride: "#FFFFFF",
  },
  { name: "React Native", category: "Mobile", icon: siReact },
  { name: "PostgreSQL", category: "Infrastructure", icon: siPostgresql },
  { name: "Redis", category: "Infrastructure", icon: siRedis },
  { name: "Docker", category: "Infrastructure", icon: siDocker },
  { name: "Git", category: "Infrastructure", icon: siGit },
  { name: "Linux", category: "Infrastructure", icon: siLinux },
  { name: "TensorFlow", category: "AI & ML", icon: siTensorflow },
  { name: "PyTorch", category: "AI & ML", icon: siPytorch },
  { name: "AI", category: "AI & ML", monogram: "AI" },
  { name: "Machine Learning", category: "AI & ML", monogram: "ML" },
];

function TechTile({ item }: { item: TechItem }) {
  const iconColor =
    item.colorOverride ?? (item.icon ? `#${item.icon.hex}` : "#AABBD3");

  return (
    <div className="group flex shrink-0 items-center gap-3.5 border border-white/10 bg-[#111827] px-5 py-3.5 transition-colors duration-200 hover:border-[#AABBD3]/60 hover:bg-[#173B70]/40">
      <div className="flex h-7 w-7 items-center justify-center transition-transform duration-200 group-hover:scale-105">
        {item.icon ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill={iconColor}
            aria-hidden="true"
          >
            <path d={item.icon.path} />
          </svg>
        ) : (
          <span className="flex h-6 w-6 items-center justify-center border border-white/20 bg-[#08090D] font-mono text-[10px] font-bold text-[#AABBD3]">
            {item.monogram}
          </span>
        )}
      </div>

      <div className="flex flex-col">
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {item.name}
        </span>
        <span className="font-mono text-[10px] tracking-wider text-[#AABBD3] uppercase">
          {item.category}
        </span>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: TechItem[];
  direction: "left" | "right";
}) {
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="marquee-container relative flex w-full max-w-full overflow-hidden py-2">
      <div className={`flex w-max shrink-0 items-center gap-4 ${animationClass}`}>
        {items.map((item, idx) => (
          <TechTile key={`${item.name}-a-${idx}`} item={item} />
        ))}
        {items.map((item, idx) => (
          <TechTile key={`${item.name}-b-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      id="technologies"
      className="relative overflow-hidden border-b border-white/10 bg-[#08090D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <motion.div variants={fadeUp}>
            <p className="font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase">
              Technology Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Tools &amp; Technologies
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="max-w-md text-sm leading-relaxed text-[#AABBD3] sm:text-base"
          >
            Spanning backend systems, modern web interfaces, cross-platform
            mobile apps, infrastructure, and machine intelligence.
          </motion.p>
        </motion.div>
      </div>

      {/* Full-bleed marquee with edge fades */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#08090D] to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#08090D] to-transparent sm:w-32"
        />

        <div className="flex flex-col gap-4">
          <MarqueeRow items={ROW_ONE} direction="left" />
          <MarqueeRow items={ROW_TWO} direction="right" />
        </div>
      </div>

      {/* Category legend */}
      <div className="mx-auto mt-10 max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-[11px] tracking-wider text-[#AABBD3] uppercase">
          <span>Backend</span>
          <span className="text-white/25">/</span>
          <span>Frontend</span>
          <span className="text-white/25">/</span>
          <span>Mobile</span>
          <span className="text-white/25">/</span>
          <span>Infrastructure</span>
          <span className="text-white/25">/</span>
          <span>AI &amp; Machine Learning</span>
        </div>
      </div>
    </section>
  );
}
