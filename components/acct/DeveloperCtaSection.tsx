export function AcctDeveloperCtaSection() {
  return (
    <>
      {/* Developer workflow block with layered gradient visual */}
      <section
        id="developers"
        className="border-t border-[#ECEEF4] bg-[#F8F9FC] py-20 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="tabular-mono text-[12px] font-medium uppercase tracking-wider text-[#7C3AED]">
              Developer experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F1117] sm:text-4xl">
              Drop into your repo,{" "}
              <span className="text-[#7C8292]">automate the close.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5E6475]">
              Run <code className="tabular-mono text-[#0F1117]">acct check</code>{" "}
              in GitHub Actions to validate every pull request that touches
              revenue rules, chart-of-accounts mappings, or period-end accruals.
            </p>

            <div className="mt-6 space-y-2.5 text-[13.5px] text-[#454B5E]">
              <div className="flex items-center gap-2.5">
                <span className="tabular-mono flex h-5 w-5 items-center justify-center rounded-full bg-[#EDE9FE] text-[11px] font-semibold text-[#5B21B6]">
                  1
                </span>
                <span>Install via Homebrew, npm, or static Linux binary</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="tabular-mono flex h-5 w-5 items-center justify-center rounded-full bg-[#EDE9FE] text-[11px] font-semibold text-[#5B21B6]">
                  2
                </span>
                <span>Version control plain-text journals &amp; YAML rules</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="tabular-mono flex h-5 w-5 items-center justify-center rounded-full bg-[#EDE9FE] text-[11px] font-semibold text-[#5B21B6]">
                  3
                </span>
                <span>Export GAAP statements to JSON, Parquet, or PDF</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#cta"
                className="inline-flex h-9 items-center justify-center rounded-full bg-[#0F1117] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#232734]"
              >
                Explore CLI reference
              </a>
              <a
                href="#features"
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#DCE0EA] bg-[#FFFFFF] px-5 text-[13px] font-medium text-[#0F1117] transition-colors hover:bg-[#F1F3F9]"
              >
                View GitHub Action
              </a>
            </div>
          </div>

          {/* Layered gradient visual */}
          <div className="lg:col-span-7">
            <div className="privy-gradient-panel relative rounded-xl border border-[#E5E0F7] p-6 sm:p-8">
              <div className="space-y-3">
                {/* Layer 1: CI workflow YAML card */}
                <div className="rounded-xl border border-[#E4E0F5] bg-[#FFFFFF]/95 p-4 shadow-sm backdrop-blur-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="tabular-mono text-[11px] font-semibold text-[#7C3AED]">
                      .github/workflows/ledger-ci.yml
                    </span>
                    <span className="tabular-mono rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#059669]">
                      passing
                    </span>
                  </div>
                  <pre className="tabular-mono overflow-x-auto text-[11.5px] leading-[1.6] text-[#374151]">
{`- name: Verify double-entry & reconciliation
  run: |
    acct check --strict
    acct reconcile --ci --tolerance 0.00
    acct bal --format json > artifacts/trial-balance.json`}
                  </pre>
                </div>

                {/* Layer 2: Execution output card */}
                <div className="rounded-xl border border-[#242838] bg-[#11131C] p-4 text-[#E5E7F0] shadow-md">
                  <div className="tabular-mono flex items-center justify-between text-[11.5px]">
                    <span className="text-[#C4B5FD]">
                      $ acct check --strict &amp;&amp; acct bal --summary
                    </span>
                    <span className="text-[#34D399]">exit 0 (9.4ms)</span>
                  </div>
                  <div className="tabular-mono mt-3 grid grid-cols-3 gap-2 rounded-lg border border-[#222738] bg-[#0B0D14] p-3 text-[11.5px]">
                    <div>
                      <div className="text-[#8890A6]">DEBITS</div>
                      <div className="mt-0.5 font-medium text-[#FFFFFF]">
                        $1,284,910.00
                      </div>
                    </div>
                    <div>
                      <div className="text-[#8890A6]">CREDITS</div>
                      <div className="mt-0.5 font-medium text-[#FFFFFF]">
                        $1,284,910.00
                      </div>
                    </div>
                    <div>
                      <div className="text-[#8890A6]">NET VARIANCE</div>
                      <div className="mt-0.5 font-medium text-[#34D399]">
                        $0.00
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Final CTA */}
      <section id="cta" className="border-t border-[#ECEEF4] bg-[#FFFFFF] py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0F1117] sm:text-5xl">
            Start committing clean books{" "}
            <span className="text-[#7C8292]">in under five minutes.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#5E6475]">
            Install the CLI locally for free, or connect your team&apos;s bank
            feeds and CI pipelines with zero-trust audit logs.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#features"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#0F1117] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#232734]"
            >
              Get started free
            </a>
            <a
              href="#developers"
              className="inline-flex h-9 items-center justify-center rounded-full border border-[#DCE0EA] bg-[#FFFFFF] px-6 text-[13.5px] font-medium text-[#0F1117] transition-colors hover:bg-[#F8F9FC]"
            >
              Book a demo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
