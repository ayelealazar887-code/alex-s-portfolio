"use client";

import {
  fadeUp,
  imageReveal,
  MOTION_EASE,
  SPRING_SMOOTH,
  textReveal,
} from "@/lib/motion";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { SocialIcons } from "./SocialIcons";

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_SMOOTH);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const portraitOpacity = useTransform(smoothProgress, [0, 0.9], [1, 0.72]);
  const textY = useTransform(smoothProgress, [0, 1], [0, 28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[min(100svh,900px)] items-center overflow-hidden border-b border-white/10 bg-[#08090D] pt-24 pb-14 lg:pt-24 lg:pb-0"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column — Editorial Typography & CTAs */}
        <motion.div
          style={{ y: textY }}
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="flex min-w-0 flex-col items-start lg:col-span-7 lg:py-16"
        >
          <motion.p
            variants={fadeUp}
            className="border border-white/15 bg-[#111827] px-3.5 py-1.5 font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase"
          >
            Software Engineer
          </motion.p>

          <motion.h1
            variants={textReveal}
            className="mt-6 font-display text-5xl leading-[0.94] font-bold tracking-[-0.04em] text-white sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]"
          >
            Alazar
            <br />
            Ayele
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#AABBD3] sm:text-lg"
          >
            I&apos;m Alazar Ayele, a Software Engineer passionate about building
            scalable digital products and modern software solutions. I work
            across backend, frontend, and mobile development, transforming ideas
            into reliable applications with clean architecture and thoughtful
            user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="inline-flex items-center border border-[#AABBD3]/30 bg-[#173B70] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#AABBD3]/60 hover:bg-[#173B70]/85"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="inline-flex items-center border border-white/15 bg-[#111827] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#AABBD3]/50 hover:bg-[#111827]/80"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links & Scroll Indicator */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex w-full flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
          >
            <SocialIcons />

            <a
              href="#technologies"
              className="font-mono text-xs tracking-[0.2em] text-[#AABBD3] uppercase transition-colors hover:text-white"
            >
              Scroll to explore
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column — Monochromatic Personal Portrait */}
        <div className="relative flex min-w-0 items-end justify-center lg:col-span-5 lg:min-h-[600px] lg:self-end">
          {/* Restrained dark-blue tonal backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 top-12 border border-white/[0.06] bg-gradient-to-b from-[#111827]/70 via-[#173B70]/25 to-[#08090D]"
          />

          <motion.div
            style={{ y: portraitY, opacity: portraitOpacity }}
            variants={imageReveal}
            initial="hidden"
            animate="visible"
            className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] lg:max-w-none"
          >
            <Image
              src="/images/alazar-portrait.png"
              alt="Portrait of Alazar Ayele, Software Engineer"
              width={900}
              height={900}
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 540px"
              className="h-auto w-full object-contain object-bottom grayscale contrast-[1.08] brightness-[0.98]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08090D] via-[#08090D]/65 to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
