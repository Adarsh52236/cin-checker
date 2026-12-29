import {
  MCA_COMPANY_TYPE_CODES,
  MCA_STATE_CODES,
  MIN_INCORPORATION_YEAR,
} from './mcaCodes';

export type IdentifierKind = 'CIN' | 'LLPIN' | 'UNKNOWN';
export type EntityKind = 'Company' | 'LLP' | 'Unknown';

export type DecodedField<T = string> =
  | { status: 'decoded'; value: T; code?: string; note?: string }
  | { status: 'not_encoded'; reason: string }
  | { status: 'invalid'; reason: string }
  | { status: 'unknown'; reason: string };

export interface IdentifierCheckResult {
  rawInput: string;
  normalizedInput: string;
  isValid: boolean;
  identifierKind: IdentifierKind;
  entityKind: EntityKind;
  errors: string[];
  warnings: string[];
  listingStatus: DecodedField<'Listed' | 'Unlisted'>;
  state: DecodedField<string>;
  yearOfIncorporation: DecodedField<number>;
  companyType: DecodedField<string>;
  /** 5-digit NIC industry code (CIN only). */
  industryCode: DecodedField<string>;
  /** 6-digit RoC serial (CIN) or 4-digit serial (LLPIN). */
  registrationNumber: DecodedField<string>;
  /** 3-letter chronological series (LLPIN only). */
  llpinSeries?: DecodedField<string>;
}

export interface CheckOptions {
  /** Override current year for deterministic testing of future-year checks. */
  currentYear?: number;
}

function unknownResult(
  rawInput: string,
  normalizedInput: string,
  errors: string[],
  warnings: string[] = []
): IdentifierCheckResult {
  const reason = 'Cannot decode because the input format is invalid.';
  return {
    rawInput,
    normalizedInput,
    isValid: false,
    identifierKind: 'UNKNOWN',
    entityKind: 'Unknown',
    errors,
    warnings,
    listingStatus: { status: 'unknown', reason },
    state: { status: 'unknown', reason },
    yearOfIncorporation: { status: 'unknown', reason },
    companyType: { status: 'unknown', reason },
    industryCode: { status: 'unknown', reason },
    registrationNumber: { status: 'unknown', reason },
  };
}

function checkLlpin(
  rawInput: string,
  normalized: string,
  warnings: string[]
): IdentifierCheckResult {
  const errors: string[] = [];

  if (/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
    errors.push(
      "Missing hyphen: LLPIN must be formatted as 3 letters, a hyphen, and 4 digits (e.g., 'AAA-1234')."
    );
  } else {
    const parts = normalized.split('-');
    if (parts.length !== 2) {
      errors.push(
        `Invalid LLPIN format: expected 'AAA-1234' (3 letters, hyphen, 4 digits), got '${normalized}'.`
      );
    } else {
      const [series, serial] = parts;
      if (!/^[A-Z]{3}$/.test(series)) {
        errors.push(
          `Invalid LLPIN series '${series}': first part before '-' must be exactly 3 uppercase letters (A-Z).`
        );
      }
      if (!/^[0-9]{4}$/.test(serial)) {
        errors.push(
          `Invalid LLPIN registration number '${serial}': second part after '-' must be exactly 4 digits (0-9).`
        );
      }
    }
  }

  const isValid = errors.length === 0;
  const [seriesPart, serialPart] = normalized.includes('-')
    ? normalized.split('-')
    : [normalized.slice(0, 3), normalized.slice(3)];

  return {
    rawInput,
    normalizedInput: normalized,
    isValid,
    identifierKind: 'LLPIN',
    entityKind: 'LLP',
    errors,
    warnings,
    listingStatus: {
      status: 'not_encoded',
      reason: 'Not encoded in LLPIN (LLPs cannot be listed on stock exchanges).',
    },
    state: {
      status: 'not_encoded',
      reason: 'State/RoC is not encoded in an LLPIN.',
    },
    yearOfIncorporation: {
      status: 'not_encoded',
      reason: 'Year of incorporation is not encoded in an LLPIN.',
    },
    companyType: {
      status: 'decoded',
      value: 'Limited Liability Partnership (LLP)',
      note: 'Inferred from LLPIN structure; no sub-type is encoded.',
    },
    industryCode: {
      status: 'not_encoded',
      reason: 'Industry (NIC) code is not encoded in an LLPIN.',
    },
    registrationNumber: /^[0-9]{4}$/.test(serialPart ?? '')
      ? { status: 'decoded', value: serialPart }
      : { status: 'invalid', reason: 'Invalid 4-digit LLPIN registration serial.' },
    llpinSeries: /^[A-Z]{3}$/.test(seriesPart ?? '')
      ? {
          status: 'decoded',
          value: seriesPart,
          note: 'Chronological 3-letter MCA issuance series.',
        }
      : { status: 'invalid', reason: 'Invalid 3-letter LLPIN series.' },
  };
}

function checkCin(
  rawInput: string,
  normalized: string,
  currentYear: number,
  warnings: string[]
): IdentifierCheckResult {
  const errors: string[] = [];

  if (normalized.length !== 21) {
    errors.push(
      `Invalid CIN length: expected 21 characters, got ${normalized.length}.`
    );
    return {
      ...unknownResult(rawInput, normalized, errors, warnings),
      identifierKind: 'CIN',
      entityKind: 'Company',
    };
  }

  const listingChar = normalized.slice(0, 1);
  const industrySegment = normalized.slice(1, 6);
  const stateSegment = normalized.slice(6, 8);
  const yearSegment = normalized.slice(8, 12);
  const typeSegment = normalized.slice(12, 15);
  const regSegment = normalized.slice(15, 21);

  // 1. Listing status (pos 1)
  let listingStatus: DecodedField<'Listed' | 'Unlisted'>;
  if (listingChar === 'L') {
    listingStatus = { status: 'decoded', value: 'Listed', code: 'L' };
  } else if (listingChar === 'U') {
    listingStatus = { status: 'decoded', value: 'Unlisted', code: 'U' };
  } else {
    const reason = `Invalid listing status '${listingChar}' at position 1: must be 'L' (Listed) or 'U' (Unlisted).`;
    errors.push(reason);
    listingStatus = { status: 'invalid', reason };
  }

  // 2. Industry NIC code (pos 2-6)
  let industryCode: DecodedField<string>;
  if (/^[0-9]{5}$/.test(industrySegment)) {
    industryCode = {
      status: 'decoded',
      value: industrySegment,
      note: '5-digit NIC code (validity against official NIC table requires a lookup database).',
    };
  } else {
    const reason = `Invalid industry code '${industrySegment}' at positions 2-6: must be 5 digits (0-9).`;
    errors.push(reason);
    industryCode = { status: 'invalid', reason };
  }

  // 3. State / RoC code (pos 7-8)
  let state: DecodedField<string>;
  if (!/^[A-Z]{2}$/.test(stateSegment)) {
    const reason = `Invalid state code '${stateSegment}' at positions 7-8: must be 2 letters (A-Z).`;
    errors.push(reason);
    state = { status: 'invalid', reason };
  } else {
    const stateInfo = MCA_STATE_CODES[stateSegment];
    if (stateInfo) {
      state = {
        status: 'decoded',
        value: stateInfo.name,
        code: stateInfo.code,
        note: stateInfo.note,
      };
    } else {
      const reason = `Unrecognized MCA state/RoC code '${stateSegment}' at positions 7-8.`;
      errors.push(reason);
      state = { status: 'invalid', reason };
    }
  }

  // 4. Year of incorporation (pos 9-12)
  let yearOfIncorporation: DecodedField<number>;
  if (!/^[0-9]{4}$/.test(yearSegment)) {
    const reason = `Invalid incorporation year '${yearSegment}' at positions 9-12: must be 4 digits (0-9).`;
    errors.push(reason);
    yearOfIncorporation = { status: 'invalid', reason };
  } else {
    const yearNum = Number(yearSegment);
    if (yearNum < MIN_INCORPORATION_YEAR || yearNum > currentYear) {
      const reason = `Invalid incorporation year ${yearNum} at positions 9-12: expected between ${MIN_INCORPORATION_YEAR} and ${currentYear}.`;
      errors.push(reason);
      yearOfIncorporation = { status: 'invalid', reason };
    } else {
      yearOfIncorporation = { status: 'decoded', value: yearNum };
    }
  }

  // 5. Company type / ownership (pos 13-15)
  let companyType: DecodedField<string>;
  if (!/^[A-Z]{3}$/.test(typeSegment)) {
    const reason = `Invalid company type code '${typeSegment}' at positions 13-15: must be 3 letters (A-Z).`;
    errors.push(reason);
    companyType = { status: 'invalid', reason };
  } else {
    const typeName = MCA_COMPANY_TYPE_CODES[typeSegment];
    if (typeName) {
      companyType = { status: 'decoded', value: typeName, code: typeSegment };
    } else {
      const reason = `Unrecognized company type code '${typeSegment}' at positions 13-15.`;
      errors.push(reason);
      companyType = { status: 'invalid', reason };
    }
  }

  // 6. RoC registration number (pos 16-21)
  let registrationNumber: DecodedField<string>;
  if (/^[0-9]{6}$/.test(regSegment)) {
    registrationNumber = { status: 'decoded', value: regSegment };
  } else {
    const reason = `Invalid RoC registration number '${regSegment}' at positions 16-21: must be 6 digits (0-9).`;
    errors.push(reason);
    registrationNumber = { status: 'invalid', reason };
  }

  return {
    rawInput,
    normalizedInput: normalized,
    isValid: errors.length === 0,
    identifierKind: 'CIN',
    entityKind: 'Company',
    errors,
    warnings,
    listingStatus,
    state,
    yearOfIncorporation,
    companyType,
    industryCode,
    registrationNumber,
  };
}

/**
 * Validates and decodes a single CIN or LLPIN string without any database or API.
 */
export function checkIdentifier(
  rawInput: string,
  options: CheckOptions = {}
): IdentifierCheckResult {
  const currentYear = options.currentYear ?? new Date().getFullYear();
  const warnings: string[] = [];

  const withoutZeroWidth = rawInput.replace(/[\u200B-\u200D\uFEFF]/g, '');
  if (withoutZeroWidth !== rawInput) {
    warnings.push('Invisible zero-width character(s) were removed.');
  }

  const trimmed = withoutZeroWidth.trim();
  const normalized = trimmed.toUpperCase();

  if (!normalized) {
    return unknownResult(rawInput, normalized, ['Input is empty.'], warnings);
  }

  if (withoutZeroWidth !== trimmed) {
    warnings.push('Leading or trailing whitespace was trimmed.');
  }
  if (trimmed !== normalized) {
    warnings.push('Lowercase characters were normalized to uppercase.');
  }

  if (/\s/.test(normalized)) {
    return unknownResult(
      rawInput,
      normalized,
      [
        'Input contains internal whitespace; CIN (21 chars) and LLPIN (e.g., AAA-1234) cannot contain spaces.',
      ],
      warnings
    );
  }

  // Route to LLPIN if it contains a hyphen or is 7-8 chars without a CIN-like length
  if (normalized.includes('-') || normalized.length === 7 || normalized.length === 8) {
    return checkLlpin(rawInput, normalized, warnings);
  }

  // Route to CIN if it is 21 chars or clearly a longer alphanumeric corporate ID attempt
  if (normalized.length === 21 || normalized.length >= 15) {
    return checkCin(rawInput, normalized, currentYear, warnings);
  }

  return unknownResult(
    rawInput,
    normalized,
    [
      `Unrecognized format (length ${normalized.length}): expected a 21-character CIN or an 8-character LLPIN ('AAA-1234').`,
    ],
    warnings
  );
}

/**
 * Processes multi-line input (one CIN or LLPIN per line).
 */
export function checkIdentifiersBatch(
  multilineInput: string,
  options: CheckOptions = {}
): IdentifierCheckResult[] {
  return multilineInput
    .split(/\r?\n/)
    .map((line) => checkIdentifier(line, options));
}
