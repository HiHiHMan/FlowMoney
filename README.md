# FlowMoney

Personal and online-store finance workspace built with HTML, CSS and Vanilla JavaScript.

## Demo systems included

- One-page multi-window workspace: drag, resize, minimize, maximize, close, restore and arrange
- Overview dashboard and transaction ledger with demo transactions
- Accounts split into personal and business balances
- Categories, budgets and editable priority groups (P1–P4)
- Debt tracking with remaining principal, installment and due date
- Assets and savings goals with progress indicators
- Online-store finance view: revenue, cost, operating expense, net profit and margin
- Custom Tables: create tables, add columns and rows
- AI Assistant demo: natural-language transaction preview, explicit confirmation before saving, and mock slip-upload/OCR flow
- Demo data stored in browser localStorage; source seed at `assets/data/demo-data.json`

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Demo data and persistence

The app starts with fictional sample records. Changes are stored only in the current browser using localStorage. Clear site data to restore the original sample set.

No Firebase writes, real AI provider, OCR engine, authentication or cloud sync are connected in this demo. Slip images are not uploaded or persisted; the current attachment flow only simulates the future OCR step.

## Firebase safety

Firebase SDK scaffolding remains in the repository, but cloud persistence is intentionally disabled until Authentication and user-scoped Realtime Database Security Rules are implemented. Never place service-account credentials or private API keys in frontend files.

## Project structure

```text
assets/
  data/demo-data.json
  css/
  js/
    data/
    modules/
    workspace/
index.html
```
