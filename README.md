# Small Business Food Costing Calculator

Offline-ready web app and Progressive Web App (PWA) for calculating food and drink product costing, selling prices, Philippine VAT & 20% SC/PWD discounts, and monthly profit projections in Philippine Pesos (₱).

## Features
- **Per-Order Costing Calculator:** Ingredients & packaging dropdowns synced with your Supply List, wastage/other cost buffer, and 3 pricing cards (**Target Markup %**, **Target Margin %**, and **Custom Selling Price**).
- **Philippine Tax & Discount Ready:** Toggle **VAT Registered? (Yes/No)**, adjust **VAT Rate %**, and switch between **VAT-Exempt (SC/PWD)** and **Regular Promo** discounts.
- **Master Supply List:** Centralized bulk Ingredients & Packaging price list that updates every recipe and monthly projection instantly.
- **Monthly Profit Projection:** Gross Sales, VAT, Net Sales, COGS, Gross Profit, OPEX breakdown, Net Profit, Net Margin %, Break-Even KPIs, and an interactive P&L bar chart.
- **Offline & Auto-Save:** Works completely offline via `sw.js` and auto-saves changes to `localStorage` with JSON backup/restore and CSV export.

## Deploy on GitHub Pages
1. Upload all files in this folder (`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `README.md`) to the **root** of a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, **Branch** to `main`, and **Folder** to `/ (root)`, then click **Save**.
4. Wait 1–2 minutes and open `https://<your-username>.github.io/<repo-name>/`.
5. To install on Android or package an APK, paste that live GitHub Pages URL into [PWABuilder](https://www.pwabuilder.com/).

## Updating the App
If you upload a new version of `index.html`, bump `CACHE_NAME` in `sw.js` (for example, from `'food-costing-v1'` to `'food-costing-v2'`) so browsers refresh their offline cache.
