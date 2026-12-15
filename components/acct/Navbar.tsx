"use client";

import Link from "next/link";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "CLI Docs", href: "#developers" },
  { label: "Workflows", href: "#cases" },
  { label: "Metrics", href: "#metrics" },
  { label: "Changelog", href: "#developers" },
];

export function AcctNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#ECEEF4] bg-[#FFFFFF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F1117] text-white">
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 4.5L6.5 8L3 11.5M8 11.5H13"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-[17px] font-bold tracking-tight text-[#0F1117]">
              acct
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[13.5px] font-medium text-[#5E6475] transition-colors hover:text-[#0F1117]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#developers"
            className="inline-flex h-9 items-center justify-center rounded-full border border-[#DCE0EA] bg-[#FFFFFF] px-4 text-[13px] font-medium text-[#0F1117] transition-colors hover:bg-[#F8F9FC]"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#0F1117] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#232734]"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
