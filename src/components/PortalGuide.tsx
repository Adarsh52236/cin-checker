const CIN_SEGMENTS = [
  { chars: 'L', label: 'Listing', desc: 'Listed (L) or Unlisted (U)' },
  { chars: '17110', label: 'Industry', desc: '5-digit NIC sector code' },
  { chars: 'MH', label: 'State / RoC', desc: 'Registrar jurisdiction' },
  { chars: '1973', label: 'Year', desc: 'Incorporation year' },
  { chars: 'PLC', label: 'Entity Type', desc: 'PTC, PLC, OPC, NPL…' },
  { chars: '019786', label: 'Serial No.', desc: '6-digit RoC number' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    tag: 'Paste',
    title: 'Drop your list',
    body: 'Paste one ID or a full column—spaces and casing are cleaned automatically.',
  },
  {
    step: '02',
    tag: 'Validate',
    title: 'Instant local check',
    body: 'Verified in your browser against MCA rules and 2026 RoC codes. Nothing leaves your device.',
  },
  {
    step: '03',
    tag: 'Review',
    title: 'Clear results',
    body: 'Valid IDs decode into readable fields; typos pinpoint the exact broken segment.',
  },
];

const PORTAL_USES = [
  {
    tag: 'KYB',
    title: 'Vendor Onboarding',
    body: 'Catch invalid IDs before running paid MCA or KYB API checks.',
  },
  {
    tag: 'Audit',
    title: 'Invoice & Compliance',
    body: 'Verify CINs on invoices and filings under Section 12(3)(c).',
  },
  {
    tag: 'Ops',
    title: 'Spreadsheet Cleanup',
    body: 'Separate valid vs. invalid rows before CRM or ERP imports.',
  },
  {
    tag: 'Lookup',
    title: 'Entity Profiling',
    body: 'Spot Company vs. LLP, state, sector, and age at a glance.',
  },
];

export function PortalGuide() {
  return (
    <section
      aria-label="About CINCheck and how it works"
      className="space-y-8"
    >
      {/* What is a CIN / LLPIN */}
      <div className="rounded-2xl border border-slate-300/90 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center rounded-full bg-purple-700 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              CIN ANATOMY
            </span>
            <h2 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-950">
              What a 21-character CIN tells you
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            LLPs use a 7-char LLPIN (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900 border border-slate-300">AAA-1234</code>)
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {CIN_SEGMENTS.map((seg) => (
            <div
              key={seg.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition-colors hover:border-purple-300 hover:bg-purple-50/40"
            >
              <code className="inline-block rounded-md bg-purple-100 px-2 py-0.5 font-mono text-xs font-bold text-purple-900 border border-purple-300/80">
                {seg.chars}
              </code>
              <div className="mt-2 text-xs font-bold text-slate-950">
                {seg.label}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600">
                {seg.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-950">
          How it works
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-300/90 bg-white p-5 shadow-sm transition-all hover:border-purple-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-purple-700 font-mono text-xs font-bold text-white">
                  {item.step}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-200">
                  {item.tag}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Common uses */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-950">
          Where teams use CINCheck
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTAL_USES.map((use) => (
            <div
              key={use.title}
              className="rounded-2xl border border-slate-300/90 bg-white p-5 shadow-sm transition-all hover:border-purple-300 hover:shadow-md"
            >
              <span className="inline-block rounded-md bg-purple-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-purple-800 border border-purple-200">
                {use.tag}
              </span>
              <h3 className="mt-2.5 text-sm font-bold text-slate-950">
                {use.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                {use.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
