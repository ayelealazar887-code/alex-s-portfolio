export function AcctBentoGridSection() {
  return (
    <section id="features" className="border-t border-[#ECEEF4] bg-[#FFFFFF] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="tabular-mono text-[12px] font-medium uppercase tracking-wider text-[#7C3AED]">
            Core primitives
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F1117] sm:text-4xl">
            Every ledger workflow,{" "}
            <span className="text-[#7C8292]">scriptable from one binary.</span>
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {/* Row 1: 2 + 1 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Card 1 (2 cols): Double-entry journal entries */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E2F6] bg-[#F8F9FC] p-6 lg:col-span-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tabular-mono rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                    acct post
                  </span>
                  <span className="tabular-mono text-[11px] text-[#6E7485]">
                    strict double-entry
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F1117]">
                  Double-entry journal entries
                </h3>
                <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-[#5E6475]">
                  Enforce zero-sum debits and credits at commit time. Post single
                  entries or pipe batch JSONL streams from billing webhooks.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-lg border border-[#E4E0F5] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#EFEFF5] bg-[#F5F3FF]/70 px-4 py-2 text-[11.5px]">
                  <span className="tabular-mono font-medium text-[#0F1117]">
                    $ acct post --file q4-accruals.journal
                  </span>
                  <span className="tabular-mono text-[#059669]">Δ $0.00</span>
                </div>
                <div className="divide-y divide-[#F1F2F7] px-4 py-1 text-[12px]">
                  <div className="flex items-center justify-between py-2.5">
                    <span className="tabular-mono text-[#0F1117]">
                      Expenses:Cloud:AWS
                    </span>
                    <span className="tabular-mono font-medium text-[#0F1117]">
                      DR $4,280.00
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="tabular-mono text-[#0F1117]">
                      Expenses:SaaS:Payroll
                    </span>
                    <span className="tabular-mono font-medium text-[#0F1117]">
                      DR $38,500.00
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="tabular-mono text-[#6E7485]">
                      Liabilities:AccruedExpenses
                    </span>
                    <span className="tabular-mono font-medium text-[#7C3AED]">
                      CR $42,780.00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 (1 col): Account reconciliation */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E2F6] bg-[#F5F3FF]/65 p-6">
              <div>
                <span className="tabular-mono inline-block rounded-full bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6] shadow-2xs">
                  acct reconcile
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F1117]">
                  Account reconciliation
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#5E6475]">
                  Match OFX, CSV, and Plaid bank statements against open ledger
                  items with deterministic tolerance rules.
                </p>
              </div>

              <div className="mt-6 space-y-2 rounded-lg border border-[#E4E0F5] bg-[#FFFFFF] p-3.5">
                {[
                  { bank: "Mercury #8841", amt: "$18,420.00", status: "Matched" },
                  { bank: "Stripe #4821", amt: "$9,140.50", status: "Matched" },
                  { bank: "Brex #1109", amt: "$142.50", status: "Review" },
                ].map((item) => (
                  <div
                    key={item.bank}
                    className="flex items-center justify-between rounded-md bg-[#F8F9FC] px-3 py-2 text-[11.5px]"
                  >
                    <span className="tabular-mono text-[#0F1117]">{item.bank}</span>
                    <div className="flex items-center gap-2">
                      <span className="tabular-mono text-[#454B5E]">{item.amt}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          item.status === "Matched"
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#FDF2F8] text-[#DB2777]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: 1 + 1 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Card 3: Multi-currency balances */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E2F6] bg-[#F8F9FC] p-6">
              <div>
                <span className="tabular-mono inline-block rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                  acct bal --fx
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F1117]">
                  Multi-currency balances
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#5E6475]">
                  Track native USD, EUR, GBP, and JPY sub-ledgers with spot or
                  period-end FX revaluation and realized gain/loss entries.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {[
                  { ccy: "USD", acct: "Assets:US:Operating", val: "$412,890.40" },
                  { ccy: "EUR", acct: "Assets:EU:SEPA", val: "€128,400.00" },
                  { ccy: "GBP", acct: "Assets:UK:Clearing", val: "£64,120.85" },
                  { ccy: "JPY", acct: "Assets:JP:Treasury", val: "¥8,450,000" },
                ].map((fx) => (
                  <div
                    key={fx.ccy}
                    className="rounded-lg border border-[#E6E8F0] bg-[#FFFFFF] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="tabular-mono text-[11px] font-semibold text-[#7C3AED]">
                        {fx.ccy}
                      </span>
                      <span className="tabular-mono text-[10px] text-[#8B92A5]">
                        FX LIVE
                      </span>
                    </div>
                    <div className="tabular-mono mt-1.5 text-[14px] font-semibold text-[#0F1117]">
                      {fx.val}
                    </div>
                    <div className="tabular-mono mt-0.5 truncate text-[10.5px] text-[#6E7485]">
                      {fx.acct}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 4: Trial balance & audit diffs */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E2F6] bg-[#F5F3FF]/50 p-6">
              <div>
                <span className="tabular-mono inline-block rounded-full bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                  acct diff HEAD~1
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0F1117]">
                  Trial balance &amp; audit diffs
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#5E6475]">
                  Inspect every adjustment between close snapshots with Git-style
                  account deltas, sign-off hashes, and exportable audit trails.
                </p>
              </div>

              <div className="mt-6 rounded-lg border border-[#E4E0F5] bg-[#FFFFFF] p-4">
                <div className="tabular-mono mb-2.5 flex items-center justify-between text-[11px] text-[#6E7485]">
                  <span>commit 9f4a21c → HEAD</span>
                  <span className="text-[#059669]">trial balance OK</span>
                </div>
                <div className="tabular-mono space-y-1.5 text-[12px]">
                  <div className="flex justify-between rounded bg-[#ECFDF5] px-2.5 py-1.5 text-[#065F46]">
                    <span>+ Assets:Bank:Checking</span>
                    <span>+$18,420.00</span>
                  </div>
                  <div className="flex justify-between rounded bg-[#FDF2F8] px-2.5 py-1.5 text-[#9D174D]">
                    <span>- Assets:AR:Pending</span>
                    <span>-$18,420.00</span>
                  </div>
                  <div className="flex justify-between rounded bg-[#F8F9FC] px-2.5 py-1.5 text-[#454B5E]">
                    <span>= Net Trial Balance</span>
                    <span>$0.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: 1 + 1 + 1 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 5: Rule automation */}
            <div className="rounded-xl border border-[#E6E2F6] bg-[#F8F9FC] p-6">
              <span className="tabular-mono inline-block rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                acct rules apply
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F1117]">
                Rule automation
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5E6475]">
                Auto-classify recurring vendor charges, payroll runs, and SaaS
                payouts via declarative YAML rules.
              </p>
              <div className="tabular-mono mt-4 rounded-lg border border-[#E6E8F0] bg-[#FFFFFF] p-3 text-[11.5px] text-[#454B5E]">
                <div>match: &quot;STRIPE*PAYOUT&quot;</div>
                <div className="text-[#7C3AED]">→ dr: Assets:Cash</div>
                <div className="text-[#059669]">→ cr: Revenue:MRR</div>
              </div>
            </div>

            {/* Card 6: Automated close checks */}
            <div className="rounded-xl border border-[#E6E2F6] bg-[#F5F3FF]/60 p-6">
              <span className="tabular-mono inline-block rounded-full bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                acct close --verify
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F1117]">
                Automated close checks
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5E6475]">
                Run pre-close assertions in CI to block period lock if suspense
                accounts or FX gaps remain open.
              </p>
              <div className="tabular-mono mt-4 space-y-1.5 rounded-lg border border-[#E4E0F5] bg-[#FFFFFF] p-3 text-[11.5px]">
                <div className="flex justify-between text-[#059669]">
                  <span>✓ Suspense == $0.00</span>
                  <span>PASS</span>
                </div>
                <div className="flex justify-between text-[#059669]">
                  <span>✓ Bank feeds synced</span>
                  <span>PASS</span>
                </div>
              </div>
            </div>

            {/* Card 7: Immutable ledger commits */}
            <div className="rounded-xl border border-[#E6E2F6] bg-[#F8F9FC] p-6">
              <span className="tabular-mono inline-block rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[11px] font-medium text-[#5B21B6]">
                acct commit
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F1117]">
                Immutable ledger commits
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5E6475]">
                Every closed period is cryptographically hashed, signed, and
                reproducible across local and CI environments.
              </p>
              <div className="tabular-mono mt-4 rounded-lg border border-[#E6E8F0] bg-[#FFFFFF] p-3 text-[11.5px] text-[#454B5E]">
                <div className="text-[#0F1117]">2026-12-close</div>
                <div className="mt-1 text-[#7C3AED]">sha256:9f4a...c21e</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
