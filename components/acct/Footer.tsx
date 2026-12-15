const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "Journal Engine", href: "#features" },
      { label: "Reconciliation", href: "#features" },
      { label: "Multi-Currency FX", href: "#features" },
      { label: "Audit Diffs", href: "#features" },
    ],
  },
  {
    heading: "Developers",
    links: [
      { label: "CLI Reference", href: "#developers" },
      { label: "GitHub Action", href: "#developers" },
      { label: "JSON Schema", href: "#developers" },
      { label: "Changelog", href: "#developers" },
    ],
  },
  {
    heading: "Workflows",
    links: [
      { label: "Startup Finance", href: "#cases" },
      { label: "Multi-Entity", href: "#cases" },
      { label: "Audit Prep", href: "#cases" },
      { label: "Automated Reporting", href: "#cases" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Security", href: "#metrics" },
      { label: "Status", href: "#metrics" },
      { label: "Privacy", href: "#cta" },
      { label: "Terms", href: "#cta" },
    ],
  },
];

export function AcctFooter() {
  return (
    <footer className="border-t border-[#ECEEF4] bg-[#F8F9FC] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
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
            </div>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[#6E7485]">
              Command-line double-entry accounting, reconciliation, and
              auditable ledger commits for modern finance and engineering teams.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[12.5px] font-semibold text-[#0F1117]">
                {col.heading}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-[#5E6475] transition-colors hover:text-[#0F1117]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E6E8F0] pt-6 text-[12px] text-[#8B92A5] sm:flex-row sm:items-center">
          <span className="tabular-mono">© 2026 acct, Inc. All rights reserved.</span>
          <span className="tabular-mono">SOC 2 Type II · Double-entry verified</span>
        </div>
      </div>
    </footer>
  );
}
