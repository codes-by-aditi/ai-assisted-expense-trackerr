# AI-Assisted Expense Tracker

A React + Vite expense tracker created for Program 05 · AI Assisted Software Development Lab (BASDLI507).

## Features
- Add, edit and delete expenses with validation
- Seeded and custom categories with colour selection
- Category deletion protection when expenses use that category
- Browser localStorage persistence
- Monthly spending summary and month-over-month comparison
- Category donut chart and six-month spending trend
- CSV export
- Responsive layout

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed in the terminal (usually http://localhost:5173).

## Production build
Run `npm run build`. Vite creates the deployable site in `dist/`.

## Deploy on Vercel
Push this folder to GitHub, import the repository in Vercel, and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Data note
Expenses and categories are stored in this browser's localStorage. They do not automatically sync between devices or browsers. Clearing site data will remove locally stored records. Export CSV regularly for a backup.
