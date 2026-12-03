"use client";

import {
  fadeUp,
  MOTION_EASE,
  panelReveal,
  staggerContainer,
  textReveal,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { Check, Copy, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SocialIcons } from "./SocialIcons";

const EMAIL = "ayelealazar887@gmail.com";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-white/10 bg-[#08090D] py-24 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={panelReveal}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="border border-white/10 bg-[#111827] p-8 sm:p-12 lg:p-16"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end"
          >
            <div className="min-w-0 lg:col-span-7">
              <motion.p
                variants={fadeUp}
                className="font-mono text-xs tracking-[0.22em] text-[#AABBD3] uppercase"
              >
                Get in Touch
              </motion.p>
              <motion.h2
                variants={textReveal}
                className="mt-4 font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
              >
                Have an idea?{" "}
                <span className="text-[#AABBD3]">
                  Let&apos;s build something meaningful.
                </span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#AABBD3]"
              >
                Whether you&apos;re looking to collaborate on a scalable backend,
                modern web platform, or mobile application, feel free to reach
                out directly.
              </motion.p>

              {/* Email & Copy Interaction */}
              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <motion.a
                  href={`mailto:${EMAIL}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                  className="inline-flex items-center gap-3 border border-[#AABBD3]/30 bg-[#173B70] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#AABBD3]/60 hover:bg-[#173B70]/85"
                >
                  <Mail className="h-4 w-4" />
                  <span>{EMAIL}</span>
                </motion.a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#08090D] px-5 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:border-[#AABBD3]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#AABBD3]" />
                      <span className="text-[#AABBD3]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#AABBD3]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </div>

            {/* Social Profiles Column */}
            <motion.div
              variants={fadeUp}
              className="flex min-w-0 flex-col border-t border-white/10 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
            >
              <p className="font-mono text-xs tracking-[0.2em] text-[#AABBD3] uppercase">
                Connect Online
              </p>
              <p className="mt-2 text-sm text-[#AABBD3]">
                Find my code, updates, and profiles across these platforms.
              </p>
              <div className="mt-6">
                <SocialIcons variant="labeled" />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
