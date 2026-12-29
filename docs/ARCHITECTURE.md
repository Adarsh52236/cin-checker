# Architecture & Tech Stack

## Stack
- **Frontend:** Vite + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Testing:** Vitest + Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `jsdom`)
- **Backend:** Node.js serverless functions (`api/` for Vercel) + local Node.js HTTP dev server (`server/index.ts`)
- **Hosting:** Vercel (`vercel.json`)

## Two-Layer Design
1. **Offline Validation & Decoding (`src/lib/`):**
   - Validates the 21-character CIN structure locally in `<1ms` before any network call.
   - Extracts Listing Status, 5-digit NIC Industry Code, State/RoC Code, Year of Incorporation, Ownership/Entity Type, and RoC Registration Number.
2. **Live Company Lookup (`api/cin/[cin].ts`):**
   - Serverless Node.js endpoint that proxies/queries MCA/KYB data providers using server-side credentials (`.env`) and caches responses.

## Directory Layout
```text
├── api/                  # Vercel Node.js serverless functions
│   ├── health.ts
│   └── cin/[cin].ts
├── docs/                 # Project documentation
├── server/               # Local Node.js dev server (port 3001)
│   └── index.ts
├── src/                  # Vite + React + TypeScript frontend
│   ├── components/
│   ├── lib/
│   ├── test/
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development Commands
```bash
npm install
npm run dev       # Starts Vite frontend (proxies /api -> localhost:3001)
npm run dev:api   # Starts local Node.js backend on port 3001
npm test          # Runs Vitest suite
npm run build     # Type-checks and builds production bundle into dist/
```
