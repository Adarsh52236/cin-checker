import { describe, expect, it } from 'vitest';
import { checkIdentifier, checkIdentifiersBatch } from './cinLlpinChecker';

const OPTIONS = { currentYear: 2026 };

describe('checkIdentifier - valid CINs', () => {
  it('decodes a listed public limited CIN', () => {
    const res = checkIdentifier('L17110MH1973PLC019786', OPTIONS);
    expect(res.isValid).toBe(true);
    expect(res.identifierKind).toBe('CIN');
    expect(res.entityKind).toBe('Company');
    expect(res.errors).toEqual([]);
    expect(res.listingStatus).toEqual({
      status: 'decoded',
      value: 'Listed',
      code: 'L',
    });
    expect(res.industryCode).toMatchObject({ status: 'decoded', value: '17110' });
    expect(res.state).toMatchObject({
      status: 'decoded',
      value: 'Maharashtra',
      code: 'MH',
    });
    expect(res.yearOfIncorporation).toEqual({ status: 'decoded', value: 1973 });
    expect(res.companyType).toEqual({
      status: 'decoded',
      value: 'Public Limited Company',
      code: 'PLC',
    });
    expect(res.registrationNumber).toEqual({ status: 'decoded', value: '019786' });
  });

  it('decodes an unlisted private limited CIN', () => {
    const res = checkIdentifier('U72200KA2020PTC123456', OPTIONS);
    expect(res.isValid).toBe(true);
    expect(res.listingStatus).toEqual({
      status: 'decoded',
      value: 'Unlisted',
      code: 'U',
    });
    expect(res.state).toMatchObject({
      status: 'decoded',
      value: 'Karnataka',
      code: 'KA',
    });
    expect(res.yearOfIncorporation).toEqual({ status: 'decoded', value: 2020 });
    expect(res.companyType).toEqual({
      status: 'decoded',
      value: 'Private Limited Company',
      code: 'PTC',
    });
  });

  it('decodes OPC, NPL, GOI, SGC, FTC, FLC, ULL, ULT, GAP, GAT company types', () => {
    const cases: Array<[string, string]> = [
      ['U74999DL2021OPC381234', 'One Person Company'],
      ['U85100TN2019NPL130001', 'Not-for-Profit License Company (Section 8)'],
      ['U40100DL2005GOI100001', 'Government of India Company'],
      ['U40109MH2008SGC180002', 'State Government Company'],
      ['U72900KA2016FTC090003', 'Subsidiary of a Foreign Company (Private)'],
      ['U65910MH1995FLC085004', 'Financial Leasing / Foreign Subsidiary (Public)'],
      ['U67120GJ2001ULL040005', 'Public Company with Unlimited Liability'],
      ['U74140HR2012ULT045006', 'Private Company with Unlimited Liability'],
      ['U91990WB1980GAP032007', 'General Association (Public)'],
      ['U91990WB1985GAT039008', 'General Association (Private)'],
    ];

    for (const [cin, expectedType] of cases) {
      const res = checkIdentifier(cin, OPTIONS);
      expect(res.isValid).toBe(true);
      expect(res.companyType).toMatchObject({
        status: 'decoded',
        value: expectedType,
      });
    }
  });

  it('supports both updated (OD, TS, UT) and legacy (OR, TG, UR) state codes', () => {
    const od = checkIdentifier('U72200OD2022PTC040001', OPTIONS);
    expect(od.isValid).toBe(true);
    expect(od.state).toMatchObject({ status: 'decoded', value: 'Odisha', code: 'OD' });

    const orLegacy = checkIdentifier('U72200OR2002PTC006543', OPTIONS);
    expect(orLegacy.isValid).toBe(true);
    expect(orLegacy.state).toMatchObject({
      status: 'decoded',
      value: 'Odisha',
      code: 'OR',
    });

    const ts = checkIdentifier('U72200TS2024PTC111222', OPTIONS);
    expect(ts.isValid).toBe(true);
    expect(ts.state).toMatchObject({ status: 'decoded', value: 'Telangana', code: 'TS' });

    const ut = checkIdentifier('U72200UT2023PTC015000', OPTIONS);
    expect(ut.isValid).toBe(true);
    expect(ut.state).toMatchObject({
      status: 'decoded',
      value: 'Uttarakhand',
      code: 'UT',
    });
  });

  it('decodes PN (RoC Pune), TZ (RoC Coimbatore), and LH (Ladakh), and rejects LA', () => {
    const pn = checkIdentifier('U74999PN2020PTC195005', OPTIONS);
    expect(pn.isValid).toBe(true);
    expect(pn.state).toMatchObject({
      status: 'decoded',
      value: 'Maharashtra (RoC Pune)',
      code: 'PN',
    });

    const tz = checkIdentifier('U72200TZ2021PTC150001', OPTIONS);
    expect(tz.isValid).toBe(true);
    expect(tz.state).toMatchObject({
      status: 'decoded',
      value: 'Tamil Nadu (RoC Coimbatore)',
      code: 'TZ',
    });

    const lh = checkIdentifier('U45200LH2022PTC000123', OPTIONS);
    expect(lh.isValid).toBe(true);
    expect(lh.state).toMatchObject({
      status: 'decoded',
      value: 'Ladakh',
      code: 'LH',
    });

    const la = checkIdentifier('U45200LA2022PTC000123', OPTIONS);
    expect(la.isValid).toBe(false);
    expect(la.errors[0]).toMatch(/Unrecognized MCA state\/RoC code 'LA'/i);
  });

  it('decodes 16 Feb 2026 RoC codes (DC, UW, MR, ME, WR)', () => {
    const cases: Array<[string, string, string]> = [
      ['U72200DC2026PTC000001', 'DC', 'Delhi (RoC Delhi-II)'],
      ['U72200UW2026PTC000002', 'UW', 'Uttar Pradesh (RoC UP-II / Noida)'],
      ['U72200MR2026PTC000003', 'MR', 'Maharashtra (RoC Mumbai-II / Navi Mumbai)'],
      ['U72200ME2026PTC000004', 'ME', 'Maharashtra (RoC Nagpur)'],
      ['U72200WR2026PTC000005', 'WR', 'West Bengal (RoC Kolkata-II)'],
    ];

    for (const [cin, code, expectedState] of cases) {
      const res = checkIdentifier(cin, OPTIONS);
      expect(res.isValid).toBe(true);
      expect(res.state).toMatchObject({
        status: 'decoded',
        code,
        value: expectedState,
      });
    }
  });
});

describe('checkIdentifier - valid LLPINs', () => {
  it('decodes a valid LLPIN and explicitly marks unencoded fields without guessing', () => {
    const res = checkIdentifier('AAA-1234', OPTIONS);
    expect(res.isValid).toBe(true);
    expect(res.identifierKind).toBe('LLPIN');
    expect(res.entityKind).toBe('LLP');
    expect(res.errors).toEqual([]);
    expect(res.companyType).toMatchObject({
      status: 'decoded',
      value: 'Limited Liability Partnership (LLP)',
    });
    expect(res.listingStatus.status).toBe('not_encoded');
    expect(res.state.status).toBe('not_encoded');
    expect(res.yearOfIncorporation.status).toBe('not_encoded');
    expect(res.industryCode.status).toBe('not_encoded');
    expect(res.llpinSeries).toMatchObject({ status: 'decoded', value: 'AAA' });
    expect(res.registrationNumber).toEqual({ status: 'decoded', value: '1234' });
  });
});

describe('checkIdentifier - invalid CINs', () => {
  it('reports wrong length', () => {
    const res = checkIdentifier('U72200KA2020PTC12345', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/expected 21 characters, got 20/i);
  });

  it('reports invalid listing status', () => {
    const res = checkIdentifier('X72200KA2020PTC123456', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/listing status 'X'/i);
    expect(res.listingStatus.status).toBe('invalid');
  });

  it('reports non-digit NIC industry code', () => {
    const res = checkIdentifier('U72A00KA2020PTC123456', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/industry code '72A00'/i);
  });

  it('reports unrecognized state code', () => {
    const res = checkIdentifier('U72200XX2020PTC123456', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/Unrecognized MCA state\/RoC code 'XX'/i);
  });

  it('reports future or pre-1850 incorporation year', () => {
    const future = checkIdentifier('U72200KA2099PTC123456', OPTIONS);
    expect(future.isValid).toBe(false);
    expect(future.errors[0]).toMatch(/2099/);

    const tooOld = checkIdentifier('U72200KA1799PTC123456', OPTIONS);
    expect(tooOld.isValid).toBe(false);
    expect(tooOld.errors[0]).toMatch(/1799/);
  });

  it('reports unrecognized company type code', () => {
    const res = checkIdentifier('U72200KA2020XYZ123456', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/Unrecognized company type code 'XYZ'/i);
  });

  it('reports non-digit RoC registration number', () => {
    const res = checkIdentifier('U72200KA2020PTC12345A', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/RoC registration number '12345A'/i);
  });

  it('collects multiple segment errors at once', () => {
    const res = checkIdentifier('Z72A00XX2099XYZ12345B', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(6);
  });
});

describe('checkIdentifier - invalid LLPINs', () => {
  it('flags missing hyphen in 7-character LLPIN', () => {
    const res = checkIdentifier('AAA1234', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.identifierKind).toBe('LLPIN');
    expect(res.errors[0]).toMatch(/Missing hyphen/i);
  });

  it('flags invalid series and serial parts around hyphen', () => {
    const res = checkIdentifier('A1A-12B4', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(2);
    expect(res.errors[0]).toMatch(/series 'A1A'/i);
    expect(res.errors[1]).toMatch(/registration number '12B4'/i);
  });

  it('flags extra hyphens', () => {
    const res = checkIdentifier('AAA-12-34', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/Invalid LLPIN format/i);
  });
});

describe('checkIdentifier - messy inputs and batch processing', () => {
  it('trims surrounding whitespace and normalizes lowercase CIN and LLPIN', () => {
    const cinRes = checkIdentifier('  \tu72200ka2020ptc123456 \n', OPTIONS);
    expect(cinRes.isValid).toBe(true);
    expect(cinRes.normalizedInput).toBe('U72200KA2020PTC123456');
    expect(cinRes.warnings).toHaveLength(2);

    const llpinRes = checkIdentifier('  aab-0420 ', OPTIONS);
    expect(llpinRes.isValid).toBe(true);
    expect(llpinRes.normalizedInput).toBe('AAB-0420');
    expect(llpinRes.warnings).toHaveLength(2);
  });

  it('rejects internal spaces including non-breaking spaces', () => {
    const res = checkIdentifier('U72200 KA 2020 PTC 123456', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toMatch(/internal whitespace/i);

    const nbspInternal = checkIdentifier('U72200\u00A0KA2020PTC123456', OPTIONS);
    expect(nbspInternal.isValid).toBe(false);
    expect(nbspInternal.errors[0]).toMatch(/internal whitespace/i);
  });

  it('trims leading and trailing non-breaking spaces', () => {
    const res = checkIdentifier('\u00A0L17110MH1973PLC019786\u00A0', OPTIONS);
    expect(res.isValid).toBe(true);
    expect(res.normalizedInput).toBe('L17110MH1973PLC019786');
    expect(res.warnings).toContain('Leading or trailing whitespace was trimmed.');
  });

  it('strips zero-width spaces and BOM characters with a warning', () => {
    const cinWithZws = checkIdentifier('\uFEFFU72200\u200BKA2020\u200CPTC123456\u200D', OPTIONS);
    expect(cinWithZws.isValid).toBe(true);
    expect(cinWithZws.normalizedInput).toBe('U72200KA2020PTC123456');
    expect(cinWithZws.warnings).toContain(
      'Invisible zero-width character(s) were removed.'
    );

    const llpinWithZws = checkIdentifier('AAA\u200B-1234', OPTIONS);
    expect(llpinWithZws.isValid).toBe(true);
    expect(llpinWithZws.normalizedInput).toBe('AAA-1234');

    const onlyZws = checkIdentifier('\u200B\uFEFF', OPTIONS);
    expect(onlyZws.isValid).toBe(false);
    expect(onlyZws.errors).toEqual(['Input is empty.']);
  });

  it('rejects empty and whitespace-only strings', () => {
    expect(checkIdentifier('', OPTIONS).errors).toEqual(['Input is empty.']);
    expect(checkIdentifier('   \t ', OPTIONS).errors).toEqual(['Input is empty.']);
  });

  it('rejects short unrecognized strings', () => {
    const res = checkIdentifier('12345', OPTIONS);
    expect(res.isValid).toBe(false);
    expect(res.identifierKind).toBe('UNKNOWN');
    expect(res.errors[0]).toMatch(/Unrecognized format \(length 5\)/i);
  });

  it('processes multi-line batch input line by line', () => {
    const batch = [
      'L17110MH1973PLC019786',
      'aaa-1234',
      '',
      'U72200XX2020PTC123456',
    ].join('\n');

    const results = checkIdentifiersBatch(batch, OPTIONS);
    expect(results).toHaveLength(4);
    expect(results[0].isValid).toBe(true);
    expect(results[0].entityKind).toBe('Company');
    expect(results[1].isValid).toBe(true);
    expect(results[1].entityKind).toBe('LLP');
    expect(results[2].isValid).toBe(false);
    expect(results[3].isValid).toBe(false);
  });
});
