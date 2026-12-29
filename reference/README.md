# FileSure (`filesure.in`) UI/UX Reference

Captured on **December 29, 2026** from `https://www.filesure.in` for design and feature inspiration for **CIN Checker**.

## Captured Screenshots
The browser agent captured the following screenshots (stored in the conversation's `browser_evidence` folder because shell copy was blocked by the missing legacy workspace path):

1. **Landing & CIN Search Hero (`final_step_6.png`):**
   `C:/Users/adars/.gemini/antigravity/brain/68f33d61-3655-4072-961c-3fd75dd62005/browser_evidence/a0cfaac6-cbb8-46e3-8b98-e423b3b922be/final_step_6.png`
2. **Interactive Company Profile Demo (`#see-it`, `final_step_14.png`):**
   `C:/Users/adars/.gemini/antigravity/brain/68f33d61-3655-4072-961c-3fd75dd62005/browser_evidence/a0cfaac6-cbb8-46e3-8b98-e423b3b922be/final_step_14.png`

To copy both screenshots into this `reference/` directory from PowerShell:
```powershell
Copy-Item "C:\Users\adars\.gemini\antigravity\brain\68f33d61-3655-4072-961c-3fd75dd62005\browser_evidence\a0cfaac6-cbb8-46e3-8b98-e423b3b922be\final_step_6.png" "c:\Users\adars\Downloads\CIN checker\reference\filesure-hero.png"
Copy-Item "C:\Users\adars\.gemini\antigravity\brain\68f33d61-3655-4072-961c-3fd75dd62005\browser_evidence\a0cfaac6-cbb8-46e3-8b98-e423b3b922be\final_step_14.png" "c:\Users\adars\Downloads\CIN checker\reference\filesure-company-profile.png"
```

## Key UI Patterns Observed on `filesure.in`
- **Unified Search Input:** Single search bar supporting Company Name, CIN, LLPIN, FCRN, Company PAN, or GSTIN with a `Companies` / `Directors` toggle and quick-try chips.
- **Structured Company Profile Tabs:** `Overview`, `Directors`, `Documents`, `Financials`, `Funding`, `Charges`, `Annual return`, `Annual filings`, `GST`, `EPFO`.
- **Overview Sub-sections:** Size (revenue, net worth, assets, borrowings, paid-up capital), Ownership, People (MD/CFO/CS with DINs, EPFO headcount), Filings status, and Growth.
