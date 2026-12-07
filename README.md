# FlowMoney

Personal Finance workspace built with **HTML, CSS and Vanilla JavaScript**.

## Current foundation

- One-page multi-window workspace
- Dashboard with income, expense, balance and savings-rate summaries
- Transaction form, search, filter and delete
- Priority & Budget preview
- AI Assistant chat UI preview
- Window drag, resize, minimize, maximize, close, restore and arrange
- Firebase SDK initialization scaffold for Realtime Database and Authentication
- Browser-local demo data until Firebase Authentication and per-user database rules are configured

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript (ES modules)
- Firebase JavaScript SDK 11.0.2
- Firebase Realtime Database
- Firebase Authentication (SDK scaffold; sign-in flow is not implemented yet)

## Run locally

Because this project uses JavaScript modules, serve it over HTTP instead of opening the HTML file directly.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Firebase setup

1. Open Firebase Console > Project settings > Your apps.
2. Register a Web App if one does not exist.
3. Copy the Web App configuration into `assets/js/firebase-config.js`.
4. Keep service-account credentials and private server keys out of this repository.
5. Before enabling cloud writes, implement Firebase Authentication and user-scoped Realtime Database Security Rules.

Database URL is prefilled for this project:

`https://flowmoney-3f2aa-default-rtdb.firebaseio.com`

**Important:** The current transaction store uses browser localStorage demo data. It does not write personal financial data to Firebase yet. This avoids exposing an unauthenticated database while the authentication and security rules are still pending.

## Project structure

```text
assets/
  css/       UI styles
  js/
    data/    Local data store
    modules/ Feature modules
    workspace/ Window manager
index.html
```

## Current limitations

- Authentication screens and sign-in flow are not implemented.
- Firebase cloud persistence is not enabled yet.
- AI provider and OCR are not connected.
- Accounts, assets, debts and savings goals are planned modules.
- Dashboard balance currently represents the selected month's income minus expenses, not total account balances.
