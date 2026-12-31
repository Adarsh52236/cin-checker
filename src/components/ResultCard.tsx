import type { DecodedField, IdentifierCheckResult } from '../lib';

interface ResultCardProps {
  result: IdentifierCheckResult;
  lineNumber: number;
}

function formatField(field?: DecodedField<string | number>): {
  text: string;
  muted: boolean;
} {
  if (!field) {
    return { text: 'Not encoded', muted: true };
  }
  if (field.status === 'decoded') {
    const codeSuffix =
      field.code && String(field.value) !== field.code ? ` (${field.code})` : '';
    return { text: `${field.value}${codeSuffix}`, muted: false };
  }
  if (field.status === 'not_encoded') {
    return { text: 'Not encoded', muted: true };
  }
  return { text: 'Invalid', muted: true };
}

export function ResultCard({ result, lineNumber }: ResultCardProps) {
  const isValid = result.isValid;
  const displayId = result.normalizedInput || result.rawInput || '(empty line)';

  const fields =
    result.entityKind === 'LLP'
      ? [
          { label: 'Entity Type', field: result.companyType },
          { label: 'Series', field: result.llpinSeries },
          { label: 'Serial No.', field: result.registrationNumber },
          { label: 'State / RoC', field: result.state },
        ]
      : [
          { label: 'Listing', field: result.listingStatus },
          { label: 'Industry (NIC)', field: result.industryCode },
          { label: 'State / RoC', field: result.state },
          { label: 'Year', field: result.yearOfIncorporation },
          { label: 'Company Type', field: result.companyType },
          { label: 'RoC Serial', field: result.registrationNumber },
        ];

  return (
    <article
      className={`rounded-2xl border bg-white p-4 sm:p-5 shadow-sm transition-colors ${
        isValid ? 'border-slate-300' : 'border-rose-300 bg-rose-50/50'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">
              #{lineNumber}
            </span>
            <code className="break-all font-mono text-sm sm:text-base font-bold text-slate-950">
              {displayId}
            </code>
          </div>
          {result.rawInput !== result.normalizedInput && result.rawInput.trim() !== '' && (
            <p className="mt-1 text-xs text-slate-600 break-all">
              Raw: <span className="font-mono">{result.rawInput}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className="rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
            {result.entityKind === 'Company'
              ? 'CIN · Company'
              : result.entityKind === 'LLP'
                ? 'LLPIN · LLP'
                : 'Unknown'}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
              isValid
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                : 'bg-rose-100 text-rose-900 border border-rose-300'
            }`}
          >
            {isValid ? 'Valid' : 'Invalid'}
          </span>
        </div>
      </div>

      {result.identifierKind !== 'UNKNOWN' && (
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 border-t border-slate-200 pt-3">
          {fields.map(({ label, field }) => {
            const formatted = formatField(field);
            return (
              <div key={label} className="min-w-0">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  {label}
                </dt>
                <dd
                  className={`mt-0.5 text-xs sm:text-sm break-words ${
                    formatted.muted
                      ? 'text-slate-500 italic'
                      : 'font-semibold text-slate-950'
                  }`}
                >
                  {formatted.text}
                </dd>
              </div>
            );
          })}
        </dl>
      )}

      {result.warnings.length > 0 && (
        <ul className="mt-3 space-y-1">
          {result.warnings.map((warning, idx) => (
            <li
              key={idx}
              className="rounded-lg bg-amber-50 border border-amber-200/80 px-3 py-1.5 text-xs text-amber-800"
            >
              {warning}
            </li>
          ))}
        </ul>
      )}

      {result.errors.length > 0 && (
        <ul className="mt-3 space-y-1">
          {result.errors.map((err, idx) => (
            <li
              key={idx}
              className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-1.5 text-xs text-rose-700"
            >
              {err}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
