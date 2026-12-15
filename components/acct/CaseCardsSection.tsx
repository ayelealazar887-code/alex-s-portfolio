const caseCards = [
  {
    tag: "Startup Finance",
    title: "Close your seed-to-Series B books in minutes",
    description:
      "Replace brittle spreadsheet macros with versioned journal scripts synced to Stripe, Mercury, and Gusto.",
    command: "acct close --month 2026-12",
    metric: "4.5h → 18m close",
    cardBg: "bg-[#FEF9C3]",
    border: "border-[#FDE047]",
    pillBg: "bg-[#FEF08A] text-[#854D0E]",
  },
  {
    tag: "Multi-Entity Ledgers",
    title: "Consolidate US, EU, and UK subsidiaries cleanly",
    description:
      "Run intercompany eliminations and multi-currency FX translation across isolated entity workspaces.",
    command: "acct consolidate --fx USD",
    metric: "12 entities synced",
    cardBg: "bg-[#F3E8FF]",
    border: "border-[#D8B4FE]",
    pillBg: "bg-[#E9D5FF] text-[#6B21A8]",
  },
  {
    tag: "Audit Prep",
    title: "Hand auditors a cryptographic paper trail",
    description:
      "Export signed trial balances, source receipts, and commit-by-commit diffs for every closed quarter.",
    command: "acct export --audit-pack q4",
    metric: "100% trace coverage",
    cardBg: "bg-[#CCFBF1]",
    border: "border-[#5EEAD4]",
    pillBg: "bg-[#99F6E4] text-[#115E59]",
  },
  {
    tag: "Automated Reporting",
    title: "Stream P&L and cashflow JSON into CI pipelines",
    description:
      "Generate GAAP income statements, balance sheets, and runway alerts on every nightly build.",
    command: "acct report pnl --json",
    metric: "Daily automated runs",
    cardBg: "bg-[#FCE7F3]",
    border: "border-[#F9A8D4]",
    pillBg: "bg-[#FBCFE8] text-[#9D174D]",
  },
];

export function AcctCaseCardsSection() {
  return (
    <section id="cases" className="bg-[#FFFFFF] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="tabular-mono text-[12px] font-medium uppercase tracking-wider text-[#7C3AED]">
            Workflows in production
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F1117] sm:text-4xl">
            Built for finance teams{" "}
            <span className="text-[#7C8292]">who ship like engineers.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {caseCards.map((card) => (
            <div
              key={card.tag}
              className={`flex flex-col justify-between rounded-xl border ${card.border} ${card.cardBg} p-5`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${card.pillBg}`}
                >
                  {card.tag}
                </span>
                <h3 className="mt-4 font-display text-[18px] font-bold leading-snug text-[#0F1117]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#374151]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 rounded-lg bg-[#FFFFFF]/80 p-3 backdrop-blur-xs">
                <div className="tabular-mono truncate text-[11px] font-medium text-[#0F1117]">
                  $ {card.command}
                </div>
                <div className="tabular-mono mt-1 text-[11px] text-[#4B5563]">
                  {card.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
