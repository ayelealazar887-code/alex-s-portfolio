const metrics = [
  {
    value: "14.2M+",
    label: "Journal entries committed",
    sub: "Zero-sum validated",
  },
  {
    value: "< 12ms",
    label: "Trial balance verification",
    sub: "Across 100k+ ledger rows",
  },
  {
    value: "99.99%",
    label: "Auto-reconciliation match",
    sub: "Deterministic bank rules",
  },
  {
    value: "0",
    label: "Unbalanced commits allowed",
    sub: "Enforced at CLI & CI",
  },
];

export function AcctMetricsSection() {
  return (
    <section
      id="metrics"
      className="border-y border-[#ECEEF4] bg-[#F8F9FC] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 divide-y divide-[#E4E7F0] rounded-xl border border-[#E4E7F0] bg-[#FFFFFF] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="p-6 md:p-7">
              <div className="tabular-mono text-3xl font-bold tracking-tight text-[#0F1117] md:text-4xl">
                {m.value}
              </div>
              <div className="mt-2 text-[14px] font-semibold text-[#0F1117]">
                {m.label}
              </div>
              <div className="tabular-mono mt-1 text-[12px] text-[#6E7485]">
                {m.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
