# Pentacloud Consulting — Salesforce Landing Page (UAE & Qatar)

A responsive, mobile-first, single-page lead-generation landing page for **Pentacloud Consulting** (a certified Salesforce, Zoho, Xero, and Cloud solutions partner with offices in Bangalore, Dubai, and Doha). Built with plain HTML, CSS, and vanilla JavaScript with zero build step.

## Folder Structure

```text
pentacloud-landing/
├── index.html          # Semantic single-page landing page + modals (draft noindex meta active)
├── styles.css          # Mobile-first CSS design system (14/16/20/28/40/56px scale, 8px grid)
├── script.js           # Vanilla JS: form validation, FAQ accordion, modals, checklist download
├── vercel.json         # Vercel static config (cleanUrls, security headers, cache headers)
├── .gitignore          # Excludes node_modules, .DS_Store, .env, .vercel, *.log
├── README.md           # Project overview, local run steps, and Vercel deployment guide
└── images/
    ├── pentacloud-logo.png
    ├── partner-salesforce.svg
    ├── partner-zoho.svg
    ├── partner-xero.svg
    ├── partner-meta.svg
    └── cert-salesforce-seal.svg
```

## How to Run Locally

No build tools or package installation are required.

1. **Direct open:** Double-click `index.html` in your file explorer to open it in any browser.
2. **Local static server (recommended):** From the project root, run:
   ```bash
   npx serve .
   ```
   Then open the `http://localhost:...` URL printed in the terminal.

## How It Deploys (GitHub + Vercel)

This repository is configured as a zero-build static site for Vercel:

1. Push this repository to GitHub (see setup commands below).
2. In **Vercel**, click **Add New Project** and import the GitHub repository.
3. Keep **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.` (project root).
4. Once linked, **every push to `main` automatically triggers a production deployment** on Vercel, and pull requests generate preview deployments.
5. `vercel.json` enables `cleanUrls: true`, applies security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`), and sets long-term `Cache-Control` headers for `/images/*`, `styles.css`, and `script.js`.

> **Pre-launch reminder:** `index.html` currently includes `<meta name="robots" content="noindex, nofollow">` so staging previews are not indexed. Remove that tag from `<head>` before launching publicly.

## Design & Conversion Architecture

- **Minimal Navbar**: Logo, clickable UAE phone (`+971 545 132 807`), and primary CTA—no extra navigation links to prevent attention leakage.
- **Section Flow**: Hero (+ form & partner trust row) &rarr; Problem &rarr; Solution/Services &rarr; How We Work (4-step 6-week roadmap) &rarr; Proof (stats, 5 Salesforce certifications, regional case study) &rarr; Industries (6 tiles) &rarr; FAQ Accordion &rarr; Final CTA Banner (repeated form) &rarr; Footer (Dubai, Doha, Bangalore + Legal modals).
- **Accessibility**: WCAG AA contrast (4.5:1+), `44px+` tap targets, `:focus-visible` states, explicit `<label for>` bindings, keyboard-navigable FAQ accordion, `loading="lazy"` on below-the-fold images, and `@media (prefers-reduced-motion: reduce)`.
