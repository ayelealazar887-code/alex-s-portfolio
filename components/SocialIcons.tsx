"use client";

import { MOTION_EASE } from "@/lib/motion";
import { motion } from "motion/react";
import { siFacebook, siGithub, siInstagram, siX } from "simple-icons";

export interface SocialLinkItem {
  name: string;
  href: string;
  svgPath: string;
  viewBox?: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/alazar-ayele-650100419",
    svgPath:
      "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "GitHub",
    href: "https://github.com/ayelealazar887-code",
    svgPath: siGithub.path,
  },
  {
    name: "X",
    href: "https://x.com/AlazarAyele8",
    svgPath: siX.path,
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/alexo.ayele.3",
    svgPath: siFacebook.path,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/al3x_at47/",
    svgPath: siInstagram.path,
  },
];

interface SocialIconsProps {
  variant?: "compact" | "labeled";
  className?: string;
}

export function SocialIcons({
  variant = "compact",
  className = "",
}: SocialIconsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map((item) => (
        <motion.a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Alazar Ayele on ${item.name}`}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className={
            variant === "labeled"
              ? "group inline-flex items-center gap-2.5 border border-white/10 bg-[#111827] px-4 py-2.5 text-sm text-[#AABBD3] transition-colors duration-200 hover:border-[#AABBD3]/50 hover:bg-[#173B70]/40 hover:text-white"
              : "group inline-flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111827] text-[#AABBD3] transition-colors duration-200 hover:border-[#AABBD3]/50 hover:bg-[#173B70]/40 hover:text-white"
          }
        >
          <svg
            viewBox={item.viewBox ?? "0 0 24 24"}
            fill="currentColor"
            className="h-4 w-4 shrink-0 transition-colors duration-200 group-hover:text-white"
            aria-hidden="true"
          >
            <path d={item.svgPath} />
          </svg>
          {variant === "labeled" && (
            <span className="font-medium tracking-tight">{item.name}</span>
          )}
        </motion.a>
      ))}
    </div>
  );
}
