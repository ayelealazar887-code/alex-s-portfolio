"use client";

import { SPRING_SMOOTH, SPRING_SNAPPY } from "@/lib/motion";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "technologies", label: "Technologies" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_SMOOTH);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#08090D]/85 backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-[#08090D]/55 backdrop-blur-md"
      }`}
    >
      {/* Subtle scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#AABBD3]"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="font-display text-sm font-semibold tracking-tight text-white transition-colors duration-200 hover:text-[#AABBD3]"
        >
          Alazar Ayele
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#AABBD3] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-[#AABBD3]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            onClick={() => handleLinkClick("contact")}
            className="inline-flex items-center border border-white/15 bg-[#111827] px-4 py-1.5 text-xs font-medium tracking-wide text-white transition-colors duration-200 hover:border-[#AABBD3]/60 hover:bg-[#173B70]"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111827] text-white transition-colors hover:border-[#AABBD3] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-[#08090D]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between border-l-2 px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "border-[#AABBD3] bg-[#111827] text-white"
                        : "border-transparent text-[#AABBD3] hover:bg-[#111827]/60 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                className="mt-3 inline-flex items-center justify-center border border-[#AABBD3]/30 bg-[#173B70] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#173B70]/85"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
