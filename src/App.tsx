import { useMemo, useState } from 'react';
import { checkIdentifiersBatch } from './lib';
import { PortalGuide } from './components/PortalGuide';
import { ResultCard } from './components/ResultCard';

const EXAMPLE_INPUT = [
  'L17110MH1973PLC019786',
  'U72200KA2020PTC123456',
  'U74999PN2020PTC195005',
  'U72200TZ2021PTC150001',
  'U45200LH2022PTC000123',
  'AAA-1234',
  'u72200dc2026ptc000001',
  'U72200XX2020PTC123456',
  'AAA1234',
].join('\n');

type FilterTab = 'all' | 'valid' | 'invalid';

export function App() {
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');

  const results = useMemo(() => {
    if (!input.trim()) {
      return [];
    }
    return checkIdentifiersBatch(input);
  }, [input]);

  const summary = useMemo(() => {
    let valid = 0;
    let invalid = 0;
    let companies = 0;
    let llps = 0;

    for (const r of results) {
      if (r.isValid) {
        valid += 1;
      } else {
        invalid += 1;
      }
      if (r.entityKind === 'Company') companies += 1;
      if (r.entityKind === 'LLP') llps += 1;
    }

    return { total: results.length, valid, invalid, companies, llps };
  }, [results]);

  const filteredResults = useMemo(() => {
    return results
      .map((result, index) => ({ result, lineNumber: index + 1 }))
      .filter(({ result }) => {
        if (filter === 'valid') return result.isValid;
        if (filter === 'invalid') return !result.isValid;
        return true;
      });
  }, [results, filter]);

  const handleTryExample = () => {
    setInput(EXAMPLE_INPUT);
    setFilter('all');
  };

  const handleClear = () => {
    setInput('');
    setFilter('all');
  };

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-950 flex flex-col">
      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-10 border-b border-slate-300/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-700 text-sm font-bold text-white shadow-xs"
            >
              C
            </span>
            <span className="text-base font-bold tracking-tight text-slate-950">
              CIN<span className="text-purple-700">Check</span>
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
            MCA CIN &amp; LLPIN Validator
          </span>
        </div>
      </header>

      {/* Hero + Paste Area */}
      <section className="bg-plus-grid border-b border-slate-300/80 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Company numbers, <span className="text-purple-700">decoded.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-slate-700 sm:text-base">
            Paste CINs or LLPINs below — one per line — to validate formats and
            inspect registration details instantly.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-slate-300 bg-white p-4 shadow-md shadow-purple-950/10 sm:p-5">
          <label htmlFor="identifier-input" className="sr-only">
            CIN or LLPIN list, one per line
          </label>
          <textarea
            id="identifier-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            spellCheck={false}
            placeholder={'L17110MH1973PLC019786\nU72200KA2020PTC123456\nAAA-1234'}
            className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50/70 p-3.5 font-mono text-sm text-slate-950 placeholder:text-slate-500 focus:border-purple-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600/20"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTryExample}
                className="rounded-lg bg-purple-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-purple-800 active:bg-purple-900 transition-colors cursor-pointer"
              >
                Try an example
              </button>
              {input && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <span className="text-xs font-medium text-slate-600">
              Supports 21-char CIN &amp; LLPIN (AAA-1234)
            </span>
          </div>
        </div>
      </section>

      {/* Summary & Results */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {results.length > 0 && (
          <div className="mb-10 border-b border-slate-200/80 pb-10">
            {/* Summary Bar */}
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-300 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    Total
                  </span>
                  <span className="text-lg font-bold text-slate-950">
                    {summary.total}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    Valid
                  </span>
                  <span className="text-lg font-bold text-emerald-800">
                    {summary.valid}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-rose-700">
                    Invalid
                  </span>
                  <span className="text-lg font-bold text-rose-800">
                    {summary.invalid}
                  </span>
                </div>
                <div className="border-l border-slate-300 pl-3 sm:pl-5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    Breakdown
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">
                    {summary.companies} Company · {summary.llps} LLP
                  </span>
                </div>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter results"
                className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1 self-start sm:self-auto"
              >
                {(
                  [
                    ['all', `All (${summary.total})`],
                    ['valid', `Valid (${summary.valid})`],
                    ['invalid', `Invalid (${summary.invalid})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={filter === key}
                    onClick={() => setFilter(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      filter === key
                        ? 'bg-white text-purple-800 shadow-xs'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Result Cards */}
            <div className="space-y-3">
              {filteredResults.map(({ result, lineNumber }) => (
                <ResultCard
                  key={`${lineNumber}-${result.rawInput}`}
                  result={result}
                  lineNumber={lineNumber}
                />
              ))}
            </div>
          </div>
        )}

        <PortalGuide />
      </main>
    </div>
  );
}

export default App;
