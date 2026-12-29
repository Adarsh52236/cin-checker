export interface StateCodeInfo {
  code: string;
  name: string;
  note?: string;
}

/**
 * Official MCA 2-letter State / Union Territory RoC codes (positions 7-8 of a CIN).
 * Includes both current MCA V3 codes (OD, TS, UT) and legacy codes (OR, TG, UR)
 * so historical CINs continue to decode accurately.
 */
export const MCA_STATE_CODES: Record<string, StateCodeInfo> = {
  AN: { code: 'AN', name: 'Andaman and Nicobar Islands' },
  AP: { code: 'AP', name: 'Andhra Pradesh' },
  AR: { code: 'AR', name: 'Arunachal Pradesh' },
  AS: { code: 'AS', name: 'Assam' },
  BR: { code: 'BR', name: 'Bihar' },
  CG: { code: 'CG', name: 'Chhattisgarh' },
  CH: { code: 'CH', name: 'Chandigarh' },
  CT: { code: 'CT', name: 'Chhattisgarh', note: 'Standard MCA code for Chhattisgarh' },
  // NOTE: DC, ME, MR, UW, WR below come from secondary sources (BizExpress, CompanysRegistration)
  // reporting new RoC codes effective 16 February 2026 (MCA Notification S.O. 6112(E)) and need official confirmation.
  DC: { code: 'DC', name: 'Delhi (RoC Delhi-II)', note: 'Secondary source (effective 16 Feb 2026); needs official confirmation' },
  DD: { code: 'DD', name: 'Daman and Diu' },
  DL: { code: 'DL', name: 'Delhi' },
  DN: { code: 'DN', name: 'Dadra and Nagar Haveli' },
  GA: { code: 'GA', name: 'Goa' },
  GJ: { code: 'GJ', name: 'Gujarat' },
  HP: { code: 'HP', name: 'Himachal Pradesh' },
  HR: { code: 'HR', name: 'Haryana' },
  JH: { code: 'JH', name: 'Jharkhand' },
  JK: { code: 'JK', name: 'Jammu and Kashmir' },
  KA: { code: 'KA', name: 'Karnataka' },
  KL: { code: 'KL', name: 'Kerala' },
  LD: { code: 'LD', name: 'Lakshadweep' },
  LH: { code: 'LH', name: 'Ladakh', note: 'MCA RoC Jammu jurisdiction' },
  ME: { code: 'ME', name: 'Maharashtra (RoC Nagpur)', note: 'Secondary source (effective 16 Feb 2026); needs official confirmation' },
  MH: { code: 'MH', name: 'Maharashtra' },
  ML: { code: 'ML', name: 'Meghalaya' },
  MN: { code: 'MN', name: 'Manipur' },
  MP: { code: 'MP', name: 'Madhya Pradesh' },
  MR: { code: 'MR', name: 'Maharashtra (RoC Mumbai-II / Navi Mumbai)', note: 'Secondary source (effective 16 Feb 2026); needs official confirmation' },
  MZ: { code: 'MZ', name: 'Mizoram' },
  NL: { code: 'NL', name: 'Nagaland' },
  OD: { code: 'OD', name: 'Odisha' },
  OR: { code: 'OR', name: 'Odisha', note: 'Legacy code (updated to OD)' },
  PB: { code: 'PB', name: 'Punjab' },
  PN: { code: 'PN', name: 'Maharashtra (RoC Pune)' },
  PY: { code: 'PY', name: 'Puducherry' },
  RJ: { code: 'RJ', name: 'Rajasthan' },
  SK: { code: 'SK', name: 'Sikkim' },
  TG: { code: 'TG', name: 'Telangana', note: 'Legacy/alternate code (updated to TS)' },
  TN: { code: 'TN', name: 'Tamil Nadu' },
  TR: { code: 'TR', name: 'Tripura' },
  TS: { code: 'TS', name: 'Telangana' },
  TZ: { code: 'TZ', name: 'Tamil Nadu (RoC Coimbatore)' },
  UK: { code: 'UK', name: 'Uttarakhand', note: 'Alternate code for Uttarakhand' },
  UP: { code: 'UP', name: 'Uttar Pradesh' },
  UR: { code: 'UR', name: 'Uttarakhand', note: 'Legacy code (updated to UT)' },
  UT: { code: 'UT', name: 'Uttarakhand' },
  UW: { code: 'UW', name: 'Uttar Pradesh (RoC UP-II / Noida)', note: 'Secondary source (effective 16 Feb 2026); needs official confirmation' },
  WB: { code: 'WB', name: 'West Bengal' },
  WR: { code: 'WR', name: 'West Bengal (RoC Kolkata-II)', note: 'Secondary source (effective 16 Feb 2026); needs official confirmation' },
};

/**
 * Official MCA 3-letter Company Type / Ownership codes (positions 13-15 of a CIN).
 */
export const MCA_COMPANY_TYPE_CODES: Record<string, string> = {
  PTC: 'Private Limited Company',
  PLC: 'Public Limited Company',
  OPC: 'One Person Company',
  NPL: 'Not-for-Profit License Company (Section 8)',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FTC: 'Subsidiary of a Foreign Company (Private)',
  FLC: 'Financial Leasing / Foreign Subsidiary (Public)',
  ULL: 'Public Company with Unlimited Liability',
  ULT: 'Private Company with Unlimited Liability',
  GAP: 'General Association (Public)',
  GAT: 'General Association (Private)',
};

export const MIN_INCORPORATION_YEAR = 1850;
