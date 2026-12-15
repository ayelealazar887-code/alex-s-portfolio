"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const heroTabs = [
  {
    id: "post",
    label: "acct post",
    command:
      'acct post --date 2026-12-15 --memo "Stripe payout #4821" \\\n  --dr Assets:Bank:Checking 18420.00 \\\n  --cr Revenue:SaaS:Subscriptions 18420.00',
    output: [
      { label: "ENTRY", value: "je_01JFM9K2A8", tone: "muted" },
      { label: "Assets:Bank:Checking", value: "+$18,420.00", tone: "green" },
      { label: "Revenue:SaaS:Subscriptions", value: "-$18,420.00", tone: "violet" },
      { label: "DELTA", value: "$0.00 (balanced)", tone: "check" },
    ],
  },
  {
    id: "reconcile",
    label: "acct reconcile",
    command: "acct reconcile --bank mercury-ops --period 2026-12",
    output: [
      { label: "STATEMENT", value: "248 txns", tone: "muted" },
      { label: "AUTO-MATCHED", value: "247 / 248", tone: "green" },
      { label: "PENDING REVIEW", value: "$142.50", tone: "violet" },
      { label: "LEDGER HASH", value: "sha256:9f4a...c21e ✓", tone: "check" },
    ],
  },
  {
    id: "bal",
    label: "acct bal",
    command: "acct bal --fx USD --as-of 2026-12-15",
    output: [
      { label: "Assets:Cash", value: "$412,890.40", tone: "green" },
      { label: "Assets:AR", value: "$68,240.00", tone: "muted" },
      { label: "Liabilities:AP", value: "-$24,110.25", tone: "violet" },
      { label: "NET EQUITY", value: "$457,020.15", tone: "check" },
    ],
  },
] as const;

export function AcctHeroSection() {
  const [activeTab, setActiveTab] = useState<(typeof heroTabs)[number]["id"]>("post");
  const [copied, setCopied] = useState(false);

  const current = heroTabs.find((t) => t.id === activeTab) ?? heroTabs[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText("npm i -g @acct/cli");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="bg-[#FFFFFF] pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E7E3F8] bg-[#F5F3FF] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C3AED]" />
            <span className="tabular-mono text-[11.5px] font-medium text-[#5B21B6]">
              v2.4 — Git-native ledger commits
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0F1117] sm:text-5xl lg:text-[52px] lg:leading-[1.06]">
            Double-entry bookkeeping{" "}
            <span className="text-[#7C8292]">built for the terminal.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[16.5px] leading-[1.6] text-[#555B6E]">
            Post balanced journal entries, reconcile bank feeds, and verify
            multi-currency trial balances directly from your CLI—with immutable,
            audit-ready ledger commits.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#0F1117] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#232734]"
            >
              Start free
            </a>
            <a
              href="#developers"
              className="inline-flex h-9 items-center justify-center rounded-full border border-[#DCE0EA] bg-[#FFFFFF] px-5 text-[13.5px] font-medium text-[#0F1117] transition-colors hover:bg-[#F8F9FC]"
            >
              Read CLI docs
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="tabular-mono inline-flex h-9 items-center gap-2 rounded-full border border-[#E6E8F0] bg-[#F8F9FC] px-3.5 text-[12px] text-[#454B5E] transition-colors hover:border-[#D5D9E6] hover:text-[#0F1117]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#7C3AED]" />
              <span>npm i -g @acct/cli</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#10B981]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#8B92A5]" />
              )}
            </button>
          </div>
        </div>

        {/* Right column: Lilac/Violet/Pink gradient panel with Accounting CLI terminal */}
        <div className="lg:col-span-6">
          <div className="privy-gradient-panel rounded-xl border border-[#E5E0F7] p-5 sm:p-7">
            <div className="overflow-hidden rounded-xl border border-[#242838] bg-[#11131C] shadow-[0_20px_50px_-15px_rgba(88,28,135,0.22)]">
              {/* Terminal title bar + command tabs */}
              <div className="flex items-center justify-between border-b border-[#222636] bg-[#161925] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F54]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F54]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F54]" />
                </div>
                <div className="flex items-center gap-1">
                  {heroTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`tabular-mono rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
                        activeTab === tab.id
                          ? "bg-[#7C3AED]/25 text-[#DDD6FE]"
                          : "text-[#8890A6] hover:text-[#D1D5E4]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terminal body */}
              <div className="p-5">
                <div className="tabular-mono text-[12px] leading-[1.65] text-[#E5E7F0]">
                  <span className="text-[#C4B5FD]">$ </span>
                  <span className="whitespace-pre-wrap">{current.command}</span>
                </div>

                <div className="mt-4 divide-y divide-[#1F2333] rounded-lg border border-[#222738] bg-[#0B0D14]">
                  {current.output.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between px-3.5 py-2.5 text-[12px]"
                    >
                      <span className="tabular-mono text-[#949BB0]">
                        {row.label}
                      </span>
                      <span
                        className={`tabular-mono font-medium ${
                          row.tone === "green"
                            ? "text-[#34D399]"
                            : row.tone === "violet"
                              ? "text-[#C4B5FD]"
                              : row.tone === "check"
                                ? "text-[#F9A8D4]"
                                : "text-[#E5E7F0]"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
