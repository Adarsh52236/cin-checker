# CIN Format Specification (As of December 29, 2026)

A **Corporate Identity Number (CIN)** issued by India's **Ministry of Corporate Affairs (MCA)** via the Registrar of Companies (RoC) is a **21-character alphanumeric identifier**.

> **Note on LLPs:** Limited Liability Partnerships do **not** receive a 21-character CIN; they are issued an **LLPIN** (Limited Liability Partnership Identification Number).

---

## 1. 21-Character Structure

Regex baseline: `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`

| Segment | Positions | Length | Type | Meaning |
| :--- | :--- | :--- | :--- | :--- |
| **1. Listing Status** | `1` | 1 | Letter (`L` or `U`) | `L` = Listed on a recognized stock exchange; `U` = Unlisted |
| **2. Industry Code** | `2–6` | 5 | Digits | 5-digit **NIC** (National Industrial Classification) code |
| **3. State / RoC Code** | `7–8` | 2 | Letters | 2-letter State/UT RoC jurisdiction code |
| **4. Incorporation Year** | `9–12` | 4 | Digits | 4-digit calendar year of incorporation |
| **5. Ownership / Type** | `13–15` | 3 | Letters | Legal category / ownership classification |
| **6. Registration No.** | `16–21` | 6 | Digits | Sequential 6-digit RoC registration serial number |

**Example:** `U72200KA2020PTC123456`
- `U`: Unlisted
- `72200`: NIC Industry Code
- `KA`: Karnataka
- `2020`: Incorporated in 2020
- `PTC`: Private Limited Company
- `123456`: RoC Registration Number

---

## 2. State / RoC Codes (MCA V3 Updated)

Recent MCA V3 registry configurations align state abbreviations with updated administrative codes (supporting both current and legacy codes when validating historical CINs):

- **Current / Updated Mappings:**
  - `OD` — Odisha (replaces legacy `OR`)
  - `TS` — Telangana (alongside `TG`)
  - `UT` — Uttarakhand (replaces legacy `UR`)
- **Standard State / UT Codes:**
  - `AN` (Andaman & Nicobar), `AP` (Andhra Pradesh), `AR` (Arunachal Pradesh), `AS` (Assam), `BR` (Bihar), `CH` (Chandigarh), `CT`/`CG` (Chhattisgarh), `DD` (Daman & Diu), `DL` (Delhi), `DN` (Dadra & Nagar Haveli), `GA` (Goa), `GJ` (Gujarat), `HP` (Himachal Pradesh), `HR` (Haryana), `JH` (Jharkhand), `JK` (Jammu & Kashmir), `KA` (Karnataka), `KL` (Kerala), `LA` (Ladakh), `LD` (Lakshadweep), `MH` (Maharashtra), `ML` (Meghalaya), `MN` (Manipur), `MP` (Madhya Pradesh), `MZ` (Mizoram), `NL` (Nagaland), `PB` (Punjab), `PY` (Puducherry), `RJ` (Rajasthan), `SK` (Sikkim), `TN` (Tamil Nadu), `TR` (Tripura), `UP` (Uttar Pradesh), `WB` (West Bengal)
- **Additional Operational / Administrative Codes (MCA V3):**
  - Specialized backend issuance/reorganization codes such as `DC`, `MR`, `ME`, `UW`, `WR` have also been observed in MCA V3 configurations.

---

## 3. Ownership / Company Type Codes (Characters 13–15)

| Code | Meaning |
| :--- | :--- |
| `PTC` | Private Limited Company |
| `PLC` | Public Limited Company |
| `OPC` | One Person Company |
| `NPL` | Not-for-Profit License Company (Section 8) |
| `GOI` | Government of India Company |
| `SGC` | State Government Company |
| `FTC` | Subsidiary of a Foreign Company (Private) |
| `FLC` | Financial Lease / Foreign Subsidiary (Public) |
| `ULL` | Public Company with Unlimited Liability |
| `ULT` | Private Company with Unlimited Liability |
| `GAP` | General Association (Public) |
| `GAT` | General Association (Private) |

---

## 4. Statutory & Lifecycle Rules
- **Section 12(3)(c), Companies Act, 2013:** Companies must print their CIN on all official letterheads, invoices, notices, and publications.
- **When a CIN Changes:** A CIN only changes if a core encoded attribute changes—such as shifting the registered office to another state, converting Private ↔ Public, or listing/delisting on a stock exchange.
