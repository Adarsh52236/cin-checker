const CIN_SEGMENTS = [
  { chars: 'L', label: 'Listing', desc: 'L = Listed, U = Unlisted' },
  { chars: '17110', label: 'Industry (NIC)', desc: '5-digit business sector' },
  { chars: 'MH', label: 'State / RoC', desc: 'Registrar jurisdiction' },
  { chars: '1973', label: 'Year', desc: 'Year of incorporation' },
  { chars: 'PLC', label: 'Entity Type', desc: 'PTC, PLC, OPC, NPL, etc.' },
  { chars: '019786', label: 'Serial No.', desc: '6-digit RoC registration' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Paste one or many lines',
    body: 'Drop a single CIN/LLPIN or paste an entire column from a spreadsheet—one identifier per line. Lowercase letters and extra spaces are normalized automatically.',
  },
  {
    step: '02',
    title: 'Instant browser-side decoding',
    body: 'Every line is checked locally against MCA 21-character CIN and 7-character LLPIN rules (including updated RoC codes) with zero data leaving your device.',
  },
  {
    step: '03',
    title: 'Spot typos before they cost you',
    body: 'Valid Companies and LLPs are decoded into readable fields, while invalid entries highlight the exact segment—length, state code, year, or format—that needs fixing.',
  },
];

const PORTAL_USES = [
  {
    title: 'Vendor & KYB Onboarding',
    body: 'Verify that a supplier, partner, or merchant provided a structurally valid CIN or LLPIN before running paid MCA/KYB API lookups.',
  },
  {
    title: 'Compliance & Invoice Audits',
    body: 'Cross-check CINs printed on invoices, letterheads, and statutory documents under Section 12(3)(c) of the Companies Act, 2013.',
  },
  {
    title: 'Bulk List Cleanup',
    body: 'Filter valid vs. invalid registration numbers across large batches before importing records into your CRM, ERP, or accounting tool.',
  },
  {
    title: 'Quick Entity Profiling',
    body: 'Immediately tell whether an entity is a Listed/Unlisted Company or an LLP, along with its state of registration, sector, and age.',
  },
];

export function PortalGuide() {
  return (
    <section
      aria-label="About CINCheck and how it works"
      className="space-y-10"
    >
      {/* What is a CIN / LLPIN */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 border border-purple-200/70">
            What this portal decodes
          </span>
          <h2 className="mt-2.5 text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Anatomy of a 21-character CIN vs. LLPIN
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            India&apos;s Ministry of Corporate Affairs (MCA) issues a{' '}
            <strong className="font-semibold text-slate-800">21-character CIN</strong>{' '}
            to registered companies and a{' '}
            <strong className="font-semibold text-slate-800">7-character LLPIN</strong>{' '}
            (e.g., <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">AAA-1234</code>) to Limited Liability Partnerships. Every CIN encodes six facts:
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {CIN_SEGMENTS.map((seg) => (
            <div
              key={seg.label}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
            >
              <code className="inline-block rounded bg-white px-2 py-0.5 font-mono text-xs font-bold text-purple-700 border border-purple-200/60">
                {seg.chars}
              </code>
              <div className="mt-2 text-xs font-semibold text-slate-900">
                {seg.label}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                {seg.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
          How this portal works
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <span className="font-mono text-xs font-bold text-purple-600">
                STEP {item.step}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Common uses */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
          Where teams use CINCheck
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTAL_USES.map((use) => (
            <div
              key={use.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {use.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {use.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
