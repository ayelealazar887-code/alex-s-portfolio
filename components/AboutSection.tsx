"use client";

import {
  fadeUp,
  panelReveal,
  SPRING_SMOOTH,
  staggerContainer,
  textReveal,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

const ENGINEERING_INTERESTS = [
  {
    index: "01",
    title: "Scalable backend systems",
    detail:
      "Designing concurrent, resilient services in Go and Node.js built for predictable performance.",
  },
  {
    index: "02",
    title: "Modern web applications",
    detail:
      "Crafting fast, accessible interfaces with React, Next.js, and TypeScript.",
  },
  {
    index: "03",
    title: "Mobile application development",
    detail:
      "Building cohesive cross-platform mobile experiences with Expo and React Native.",
  },
  {
    index: "04",
    title: "SaaS architecture",
    detail:
      "Structuring multi-tenant workspaces, role boundaries, and clean domain isolation.",
  },
  {
    index: "05",
    title: "Database design",
    detail:
      "Modeling relational schemas and caching strategies with PostgreSQL and Redis.",
  },
  {
    index: "06",
    title: "Software engineering",
    detail:
      "Applying clean architecture, maintainability, and end-to-end product thinking.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_SMOOTH);
  const panelY = useTransform(smoothProgress, [0, 1], [24, -24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/10 bg-[#111827] py-24 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Asymmetric Editorial Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div variants={textReveal} className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase">
              About Me
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Engineering complete products from{" "}
              <span className="text-[#AABBD3]">database to interface.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-end lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#AABBD3] sm:text-lg">
              I enjoy building complete software products, connecting solid
              backend architecture and database design with modern web and
              mobile experiences. Every layer matters—from how data is modeled
              and served to how a person interacts with it on screen.
            </p>
          </motion.div>
        </motion.div>

        {/* Asymmetric Rectangular Information Panel + Interests Grid */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <motion.div
            style={{ y: panelY }}
            variants={panelReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="min-w-0 lg:col-span-5"
          >
            <div className="border border-white/10 bg-[#08090D] p-7 sm:p-9">
              <div className="border-b border-white/10 pb-5">
                <span className="font-mono text-xs tracking-widest text-[#AABBD3] uppercase">
                  System Philosophy
                </span>
              </div>

              <div className="mt-7 space-y-6">
                <div className="border-l-2 border-[#173B70] pl-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Clean Architecture
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AABBD3]">
                    Clear boundaries between domain logic, APIs, and persistence
                    so systems stay adaptable as they grow.
                  </p>
                </div>

                <div className="border-l-2 border-[#173B70] pl-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    End-to-End Ownership
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AABBD3]">
                    Working across Go, TypeScript, Next.js, and Expo to ship
                    cohesive web and mobile products.
                  </p>
                </div>

                <div className="border-l-2 border-[#173B70] pl-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Thoughtful Craft
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AABBD3]">
                    Deliberate interfaces, responsive layouts, and reliable
                    engineering under the hood.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Grid of Engineering Interests */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7"
          >
            {ENGINEERING_INTERESTS.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="border-t border-white/10 pt-6 transition-colors duration-200 hover:border-[#AABBD3]/60"
              >
                <span className="font-mono text-xs text-[#AABBD3]">
                  {item.index}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#AABBD3]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
