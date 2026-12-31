import { useState } from 'react';

interface CinSegment {
  id: string;
  chars: string;
  positions: string;
  length: number;
  pct: number;
  label: string;
  desc: string;
  examples: string;
  badgeClass: string;
  barClass: string;
}

const CIN_SEGMENTS: CinSegment[] = [
  {
    id: 'listing',
    chars: 'L',
    positions: 'Pos 1',
    length: 1,
    pct: 5,
    label: 'Listing Status',
    desc: 'Indicates whether the company is listed on a recognized Indian stock exchange.',
    examples: 'L = Listed · U = Unlisted',
    badgeClass: 'bg-purple-700 text-white border-purple-800',
    barClass: 'bg-purple-600 hover:bg-purple-700',
  },
  {
    id: 'industry',
    chars: '17110',
    positions: 'Pos 2–6',
    length: 5,
    pct: 24,
    label: 'NIC Industry Code',
    desc: '5-digit National Industrial Classification code for the primary business activity.',
    examples: '17110 = Textiles · 72200 = Software',
    badgeClass: 'bg-indigo-700 text-white border-indigo-800',
    barClass: 'bg-indigo-600 hover:bg-indigo-700',
  },
  {
    id: 'state',
    chars: 'MH',
    positions: 'Pos 7–8',
    length: 2,
    pct: 10,
    label: 'State / RoC Code',
    desc: '2-letter Registrar of Companies jurisdiction, including 2026 MCA V3 RoC codes.',
    examples: 'MH = Maharashtra · KA = Karnataka · DC = Delhi-II',
    badgeClass: 'bg-sky-700 text-white border-sky-800',
    barClass: 'bg-sky-600 hover:bg-sky-700',
  },
  {
    id: 'year',
    chars: '1973',
    positions: 'Pos 9–12',
    length: 4,
    pct: 19,
    label: 'Incorporation Year',
    desc: '4-digit calendar year in which the company was legally incorporated.',
    examples: '1973 · 2020 · 2026',
    badgeClass: 'bg-emerald-700 text-white border-emerald-800',
    barClass: 'bg-emerald-600 hover:bg-emerald-700',
  },
  {
    id: 'type',
    chars: 'PLC',
    positions: 'Pos 13–15',
    length: 3,
    pct: 14,
    label: 'Entity / Ownership Type',
    desc: '3-letter legal structure classification assigned by the Ministry of Corporate Affairs.',
    examples: 'PTC = Private Ltd · PLC = Public Ltd · OPC = One Person Co.',
    badgeClass: 'bg-amber-600 text-white border-amber-700',
    barClass: 'bg-amber-500 hover:bg-amber-600',
  },
  {
    id: 'serial',
    chars: '019786',
    positions: 'Pos 16–21',
    length: 6,
    pct: 28,
    label: 'RoC Serial Number',
    desc: 'Unique 6-digit sequential registration number issued by that RoC.',
    examples: '019786 · 123456',
    badgeClass: 'bg-slate-800 text-white border-slate-900',
    barClass: 'bg-slate-700 hover:bg-slate-800',
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Normalize Input',
    subtitle: 'Clean & split lines',
    body: 'Trims whitespace, strips invisible characters, and uppercases every line automatically.',
    sampleLabel: 'Raw → Clean',
    sampleValue: '  u72200ka2020ptc123456  →  U72200KA2020PTC123456',
  },
  {
    step: '02',
    title: 'Validate MCA Rules',
    subtitle: 'Browser-side engine',
    body: 'Checks all 6 CIN segments or 7-char LLPIN format against 2026 RoC codes with zero server calls.',
    sampleLabel: 'Checks run',
    sampleValue: 'Length · Listing · NIC · RoC Code · Year · Entity Type',
  },
  {
    step: '03',
    title: 'Structured Output',
    subtitle: 'Decode or pinpoint',
    body: 'Valid IDs expand into readable fields; invalid ones highlight the exact broken segment.',
    sampleLabel: 'Outcome',
    sampleValue: 'Summary counts + Filterable Valid / Invalid cards',
  },
];

const USE_CASES = [
  {
    id: 'kyb',
    tag: 'KYB',
    title: 'Vendor & Merchant Onboarding',
    summary: 'Catch typos before paying for live MCA or KYB API lookups.',
    sampleInput: 'U72200XX2020PTC123456',
    sampleStatus: 'Caught locally',
    sampleDetail: "Unrecognized MCA state/RoC code 'XX' — saved an unnecessary API call.",
  },
  {
    id: 'audit',
    tag: 'Audit',
    title: 'Invoice & Compliance Checks',
    summary: 'Verify CINs printed on invoices and letterheads under Section 12(3)(c).',
    sampleInput: 'L17110MH1973PLC019786',
    sampleStatus: 'Verified format',
    sampleDetail: 'Listed · Maharashtra (MH) · Public Limited Company · Inc. 1973.',
  },
  {
    id: 'ops',
    tag: 'Ops',
    title: 'Bulk Spreadsheet Cleanup',
    summary: 'Paste entire columns to separate valid Companies and LLPs from broken rows.',
    sampleInput: '500 pasted rows',
    sampleStatus: 'Instant triage',
    sampleDetail: 'Filter All / Valid / Invalid tabs in one click before CRM or ERP import.',
  },
  {
    id: 'lookup',
    tag: 'Lookup',
    title: 'Quick Entity Profiling',
    summary: 'Distinguish a 21-char Company CIN from a 7-char LLPIN at a glance.',
    sampleInput: 'AAA-1234',
    sampleStatus: 'LLPIN · LLP',
    sampleDetail: 'Limited Liability Partnership (Series AAA · Serial 1234).',
  },
];

export function PortalGuide() {
  const [activeSegId, setActiveSegId] = useState<string>(CIN_SEGMENTS[0].id);
  const [activeUseId, setActiveUseId] = useState<string>(USE_CASES[0].id);

  const activeSeg =
    CIN_SEGMENTS.find((s) => s.id === activeSegId) ?? CIN_SEGMENTS[0];
  const activeUse =
    USE_CASES.find((u) => u.id === activeUseId) ?? USE_CASES[0];

  return (
    <section
      aria-label="About CINCheck and how it works"
      className="space-y-10"
    >
      {/* 1. CIN ANATOMY — Interactive Segmented Token Chart */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-purple-700 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              CIN ANATOMY CHART
            </span>
            <h2 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-950">
              How 21 characters encode a company
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-700">
              Click any segment in the chart below to inspect what it represents.
            </p>
          </div>

          <div className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs">
            <span className="font-semibold text-slate-700">LLPs use 7 chars: </span>
            <code className="font-mono font-bold text-purple-800">AAA-1234</code>
          </div>
        </div>

        {/* Proportional Segmented Bar */}
        <div
          role="tablist"
          aria-label="CIN character segments"
          className="mt-6 flex flex-wrap sm:flex-nowrap gap-1.5 rounded-xl bg-slate-100 p-2 border border-slate-300"
        >
          {CIN_SEGMENTS.map((seg) => {
            const isSelected = seg.id === activeSeg.id;
            return (
              <button
                key={seg.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSegId(seg.id)}
                style={{ flexGrow: seg.length }}
                className={`min-w-[68px] rounded-lg px-2.5 py-3 text-center text-white transition-all cursor-pointer ${seg.barClass} ${
                  isSelected
                    ? 'ring-2 ring-slate-950 ring-offset-2 ring-offset-slate-100 scale-[1.01] shadow-md'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div className="font-mono text-sm sm:text-base font-bold tracking-wider">
                  {seg.chars}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-white/90">
                  {seg.label.split(' ')[0]} · {seg.length}c
                </div>
              </button>
            );
          })}
        </div>

        {/* Segment Inspector + Proportional Distribution */}
        <div className="mt-5 grid gap-5 lg:grid-cols-5">
          {/* Active Segment Detail */}
          <div className="lg:col-span-3 rounded-xl border border-slate-300 bg-slate-50/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${activeSeg.badgeClass}`}
              >
                {activeSeg.chars}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {activeSeg.positions} ({activeSeg.length}{' '}
                {activeSeg.length === 1 ? 'char' : 'chars'} · {activeSeg.pct}%)
              </span>
            </div>
            <h3 className="mt-2.5 text-base font-bold text-slate-950">
              {activeSeg.label}
            </h3>
            <p className="mt-1 text-sm text-slate-700">{activeSeg.desc}</p>
            <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono text-slate-800">
              {activeSeg.examples}
            </div>
          </div>

          {/* Mini Horizontal Bar Breakdown */}
          <div className="lg:col-span-2 rounded-xl border border-slate-300 bg-white p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
              21-Character Allocation
            </div>
            <div className="mt-3 space-y-2.5">
              {CIN_SEGMENTS.map((seg) => {
                const isSelected = seg.id === activeSeg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setActiveSegId(seg.id)}
                    className={`w-full text-left transition-opacity cursor-pointer ${
                      isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-semibold ${
                          isSelected ? 'text-purple-800' : 'text-slate-800'
                        }`}
                      >
                        {seg.label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-600">
                        {seg.length} / 21
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${seg.pct}%` }}
                        className={`h-full rounded-full ${seg.barClass}`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. HOW IT WORKS — Connected 3-Stage Pipeline Flow */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              PROCESSING PIPELINE
            </span>
            <h2 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-950">
              How this portal works
            </h2>
          </div>
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-300 rounded-full px-3 py-1">
            100% Client-Side · Zero Upload
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PIPELINE_STAGES.map((stage, idx) => (
            <div key={stage.step} className="relative flex flex-col">
              <div className="flex-1 rounded-xl border border-slate-300 bg-slate-50/80 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-purple-700 font-mono text-xs font-bold text-white">
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {stage.subtitle}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-950">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-700">
                  {stage.body}
                </p>
                <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {stage.sampleLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-900 break-words">
                    {stage.sampleValue}
                  </div>
                </div>
              </div>
              {idx < PIPELINE_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute -right-3 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-xs font-bold text-purple-700 shadow-2xs"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. WHERE TEAMS USE CINCHECK — Interactive Use-Case Matrix */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-7 shadow-sm">
        <div>
          <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-purple-900 border border-purple-300">
            REAL-WORLD USES
          </span>
          <h2 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-950">
            Where teams use CINCheck
          </h2>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-5">
          {/* Left selector list */}
          <div
            role="tablist"
            aria-label="Use cases"
            className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
          >
            {USE_CASES.map((use) => {
              const isSelected = use.id === activeUse.id;
              return (
                <button
                  key={use.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveUseId(use.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50/70 shadow-xs'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-bold ${
                        isSelected ? 'text-purple-900' : 'text-slate-900'
                      }`}
                    >
                      {use.title}
                    </div>
                  </div>
                  <span
                    className={`ml-2 shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                      isSelected
                        ? 'bg-purple-700 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {use.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right live preview panel */}
          <div className="lg:col-span-3 rounded-xl border border-slate-300 bg-slate-950 p-5 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-purple-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  {activeUse.tag} Workflow
                </span>
                <span className="text-xs font-semibold text-emerald-400">
                  {activeUse.sampleStatus}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">
                {activeUse.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                {activeUse.summary}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Example Check
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-300">
                {activeUse.sampleInput}
              </div>
              <div className="mt-2 text-xs sm:text-sm text-slate-200">
                {activeUse.sampleDetail}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
