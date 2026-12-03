"use client";

import {
  fadeUp,
  staggerContainer,
  textReveal,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { motion } from "motion/react";

const FOCUS_AREAS = [
  {
    index: "01",
    title: "Backend Engineering",
    description:
      "Building concurrent, fault-tolerant services, background workers, and clean domain-driven architectures.",
    tags: ["Go", "Node.js", "NestJS", "Express.js", "Python"],
  },
  {
    index: "02",
    title: "Frontend Engineering",
    description:
      "Designing responsive, accessible web applications with strong type safety, deliberate motion, and modern rendering.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "03",
    title: "Mobile Development",
    description:
      "Shipping smooth cross-platform mobile applications with native feel and shared business logic.",
    tags: ["Expo", "React Native", "TypeScript"],
  },
  {
    index: "04",
    title: "SaaS Architecture",
    description:
      "Structuring multi-tenant workspaces, organization boundaries, and reliable operational workflows.",
    tags: ["Multi-Tenancy", "Docker", "System Design"],
  },
  {
    index: "05",
    title: "API Development",
    description:
      "Designing predictable REST APIs with clear contracts, validation, authentication, and error handling.",
    tags: ["REST APIs", "Go", "TypeScript", "OpenAPI"],
  },
  {
    index: "06",
    title: "Database Design",
    description:
      "Modeling normalized relational schemas, indexing strategies, and low-latency caching layers.",
    tags: ["PostgreSQL", "Redis", "Data Modeling"],
  },
];

export function EngineeringFocusSection() {
  return (
    <section
      id="focus"
      className="relative overflow-hidden border-b border-white/10 bg-[#111827] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-14 grid grid-cols-1 gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end"
        >
          <motion.div variants={textReveal} className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase">
              Capabilities &amp; Interests
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Engineering Focus
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed text-[#AABBD3] sm:text-base lg:col-span-5"
          >
            Core disciplines I focus on when architecting and delivering modern
            software systems.
          </motion.p>
        </motion.div>

        {/* Horizontal Editorial Rows */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="divide-y divide-white/10 border-y border-white/10"
        >
          {FOCUS_AREAS.map((area) => (
            <motion.div
              key={area.title}
              variants={fadeUp}
              className="group grid grid-cols-1 items-start gap-5 border-l-2 border-transparent py-7 transition-colors duration-200 hover:border-l-[#AABBD3] hover:bg-[#08090D]/40 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-5"
            >
              {/* Index + Title */}
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[#AABBD3]">
                  {area.index}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {area.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[#AABBD3] lg:col-span-5">
                {area.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 bg-[#08090D] px-3 py-1 font-mono text-[11px] text-[#AABBD3] transition-colors duration-200 group-hover:border-[#AABBD3]/40 group-hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
