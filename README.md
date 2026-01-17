# tender-assist-core

Drop-in, audited core for generating tender submission packs (TypeScript + React friendly).

What this repo contains
- Pricing engine (deterministic VAT math)
- Compliance engine with deterministic rules
- Browser PDF generator (jsPDF + autotable)
- Server-side PDF generator (pdf-lib) that returns a Buffer
- buildTenderPack entry function (auto-calculates pricing when pricingInput provided)
- Demo React component (src/demo/TenderDemo.tsx)
- Jest tests
- GitHub Actions CI

Quick start (developer machine / browser flows)
1. Install deps
   npm install

2. Build
   npm run build

3. Run tests
   npm run test

Usage
- Client/browser:
  - Import buildTenderPack from src/buildTenderPack
  - Provide TenderData with pricingInput (or precomputed pricingData)
  - buildTenderPack(...) will generate and trigger a browser download (unless skipPdf is set)

- Server:
  - Use generateTenderPDFServer to obtain a Buffer (PDF) for returning from an API:
    import { generateTenderPDFBuffer } from './src/pdf/generateTenderPDFServer';
    const buf = await generateTenderPDFBuffer(tenderData, complianceResult);

Create a GitHub repo quickly
- Ensure GitHub CLI installed and authenticated:
  gh auth login

- Run:
  ./create_repo.sh

Notes
- If you want the canonical/legal rules replaced verbatim, paste them into src/compliance/rules.ts and commit; the validator will run them deterministically.
- CI is included (.github/workflows/ci.yml) to run build + tests.