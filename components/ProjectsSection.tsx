"use client";

import {
  fadeUp,
  MOTION_EASE,
  panelReveal,
  SPRING_SMOOTH,
  staggerContainer,
  textReveal,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

const PROJECT_ONE_STACK = [
  "Golang",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Docker",
];

const PROJECT_TWO_STACK = [
  "Next.js",
  "React",
  "Expo",
  "React Native",
  "TypeScript",
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_SMOOTH);
  const projectOneY = useTransform(smoothProgress, [0, 1], [22, -22]);
  const projectTwoY = useTransform(smoothProgress, [0, 1], [26, -26]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/10 bg-[#08090D] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end lg:mb-24"
        >
          <motion.div variants={textReveal}>
            <p className="font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="max-w-md text-sm leading-relaxed text-[#AABBD3] sm:text-base"
          >
            Focused engineering builds across multi-tenant SaaS architecture,
            web storefronts, and cross-platform mobile applications.
          </motion.p>
        </motion.div>

        {/* Project 01 — Large Asymmetric SaaS Showcase */}
        <motion.article
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Rectangular Architectural Panel (Left 7 cols) */}
          <motion.div
            style={{ y: projectOneY }}
            variants={panelReveal}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="min-w-0 border border-white/10 bg-[#111827] p-6 transition-colors duration-300 group-hover:border-[#AABBD3]/50 sm:p-8 lg:col-span-7"
          >
            <div className="border border-white/10 bg-[#08090D] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-[#AABBD3]">
                  WORKSPACE / PAYROLL-CORE
                </span>
                <span className="border border-[#173B70] bg-[#173B70]/40 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                  Multi-Tenant
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border border-white/10 bg-[#111827] p-4">
                  <p className="font-mono text-[10px] text-[#AABBD3] uppercase">
                    01 / Isolation
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    Organization Workspaces
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#AABBD3]">
                    Tenant-scoped organization contexts and role boundaries.
                  </p>
                </div>

                <div className="border border-white/10 bg-[#111827] p-4">
                  <p className="font-mono text-[10px] text-[#AABBD3] uppercase">
                    02 / Execution
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    Payroll Workflows
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#AABBD3]">
                    Structured pay cycles, approvals, and ledger state.
                  </p>
                </div>

                <div className="border border-white/10 bg-[#111827] p-4">
                  <p className="font-mono text-[10px] text-[#AABBD3] uppercase">
                    03 / Core
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-white">
                    Go Backend Service
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#AABBD3]">
                    Typed REST APIs backed by PostgreSQL and Docker.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[11px] text-[#AABBD3]">
                <span>PostgreSQL Schema Isolation</span>
                <span>Containerized Deployment</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Details (Right 5 cols) */}
          <motion.div
            variants={fadeUp}
            className="flex min-w-0 flex-col lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-[#AABBD3]">
                PROJECT 01
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="font-mono text-[11px] text-[#AABBD3] uppercase">
                SaaS Platform
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Payroll Management System
            </h3>

            <p className="mt-5 text-base leading-relaxed text-[#AABBD3]">
              A multi-tenant payroll management platform built using Go (Golang)
              and Next.js, focused on scalable architecture, organization
              workspaces, and payroll management workflows.
            </p>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-widest text-[#AABBD3] uppercase">
                Technology Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROJECT_ONE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-white transition-colors duration-200 group-hover:border-[#AABBD3]/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.article>

        {/* Project 02 — Contrasting Flipped Layout (Web + Mobile Composition) */}
        <motion.article
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="group mt-24 grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-20 lg:mt-32 lg:grid-cols-12 lg:gap-12 lg:pt-28"
        >
          {/* Editorial Details (Left 5 cols on desktop) */}
          <motion.div
            variants={fadeUp}
            className="order-2 flex min-w-0 flex-col lg:order-1 lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-[#AABBD3]">
                PROJECT 02
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="font-mono text-[11px] text-[#AABBD3] uppercase">
                Web &amp; Mobile
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              E-commerce Applications
            </h3>

            <p className="mt-5 text-base leading-relaxed text-[#AABBD3]">
              Development of modern e-commerce applications across web and
              mobile platforms using Next.js and Expo.
            </p>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-widest text-[#AABBD3] uppercase">
                Technology Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROJECT_TWO_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-white transition-colors duration-200 group-hover:border-[#AABBD3]/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Dual-Platform Rectangular Panel (Right 7 cols on desktop) */}
          <motion.div
            style={{ y: projectTwoY }}
            variants={panelReveal}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="order-1 min-w-0 border border-white/10 bg-[#111827] p-6 transition-colors duration-300 group-hover:border-[#AABBD3]/50 sm:p-8 lg:order-2 lg:col-span-7"
          >
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-12">
              {/* Web Storefront Panel */}
              <div className="flex flex-col justify-between border border-white/10 bg-[#08090D] p-5 sm:col-span-7">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="font-mono text-xs text-white">
                      WEB STOREFRONT
                    </span>
                    <span className="font-mono text-[10px] text-[#AABBD3]">
                      Next.js / App Router
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="border border-white/10 bg-[#111827] p-3.5">
                      <p className="font-display text-xs font-semibold text-white">
                        Product Discovery &amp; Catalog
                      </p>
                      <p className="mt-1 text-[11px] text-[#AABBD3]">
                        Server-rendered views and responsive filtering.
                      </p>
                    </div>
                    <div className="border border-white/10 bg-[#111827] p-3.5">
                      <p className="font-display text-xs font-semibold text-white">
                        Shared TypeScript Domain
                      </p>
                      <p className="mt-1 text-[11px] text-[#AABBD3]">
                        Consistent cart, order, and inventory contracts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Expo Panel */}
              <div className="flex flex-col justify-between border border-white/15 bg-[#08090D] p-5 sm:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="font-mono text-xs text-white">
                      MOBILE APP
                    </span>
                    <span className="border border-[#173B70] bg-[#173B70]/40 px-2 py-0.5 font-mono text-[10px] text-white">
                      Expo
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="border border-white/10 bg-[#111827] p-3.5">
                      <p className="font-display text-xs font-semibold text-white">
                        Cross-Platform UI
                      </p>
                      <p className="mt-1 text-[11px] text-[#AABBD3]">
                        React Native navigation and native-feel gestures.
                      </p>
                    </div>
                    <div className="border border-white/10 bg-[#173B70]/30 p-3.5">
                      <p className="font-mono text-[11px] text-white">
                        Cart &amp; Checkout Flow
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
}
