# HR SURGEONS · CORPORATE WEB PLATFORM & OPERATIONS ENGINE
### VC-Ready, Enterprise-Grade, HIPAA-Compliant Edge Infrastructure
**Deploy Destination:** Cloudflare Pages (Edge Networks)
**Core Technologies:** Next.js 16.1.6 (App Router) • React 19.2.0 • Tailwind CSS 4.2.1 • Cloudflare Pages/Wrangler • Hono Edge Framework • SQLite/D1

---

## 🏛️ ENTERPRISE ARCHITECTURE OVERVIEW

This repository represents the complete, unified digital presence and business operations engine for **HR Surgeons LLC** (Human Resource Surgeons LLC), led by Founder & Principal **Nichelle Shillingford**. 

The codebase is built to meet institutional venture capital (VC) standards, utilizing a strictly typed, statically pre-rendered Next.js 16 App Router foundation optimized for high performance, sub-millisecond edge evaluations, and complete accessibility compliance (WCAG 2.1 AA).

### 📂 Repository Directory Map

```text
hr-surgeons/ (Root Workspace)
├── src/ (Next.js 16 Web Application Source)
│   ├── app/ (App Router Routes)
│   │   ├── layout.tsx (Global HTML Frame with Cormorant Garamond & Outfit fonts)
│   │   ├── page.tsx (High-conversion landing page with Sage & Carbon styling)
│   │   ├── calculator/ (Interactive PE lead-generation EBITDA Calculator)
│   │   └── faq/ (AEO-optimized FAQ Directory with embedded JSON-LD metadata)
│   └── components/ (Reusable, responsive UI layout elements)
│
├── hr-surgeons-business-suite/ (Deep Research & B2B Strategy Suite)
│   ├── README.md (Business Suite Map & Systems Guide)
│   ├── CLIENT CONVERSION: Conversions reports, proposals, and pricing guides
│   ├── COMPLIANCE & LEGAL: HIPAA security audits, BAAs, contracts, and PIP templates
│   ├── OPERATIONS & WORKFLOWS: Onboarding automations, SaaS tech-stack integrations, and SOPs
│   └── MARKETING & SALES: Outreach cadences, cold emails, phone scripts, and LinkedIn plans
│
├── wrangler.toml (Cloudflare Pages edge-deployment configuration)
├── package.json (Pinned B2B dependencies)
├── tsconfig.json (Strict TypeScript configuration)
├── SECURITY.md (Vulnerability reporting & HIPAA response guidelines)
├── CONTRIBUTING.md (Enterprise engineering guidelines & atomic commit rules)
└── CHANGELOG.md (Version history tracking)
```

---

## ⚡ TECH STACK SPECIFICATIONS

### 1. Frontend & Rendering
*   **Next.js 16.1.6 (App Router)**: Utilizing React Server Components (RSC) by default for zero-bundle-size layouts, and Turbopack for lightning-fast compilation times.
*   **React 19.2.0**: Utilizing the stable React Compiler to eliminate manual memoization (`useMemo`, `useCallback`).
*   **Tailwind CSS 4.2.1**: A high-performance, native CSS-only configuration (compiled via `@import` rules in global styles; zero obsolete `tailwind.config.js` layout bloat).

### 2. Embedded Lead Capture
*   **EBITDA Calculator**: An interactive financial tool at `/calculator` that calculates actual annual monetary leakage from voluntary talent attrition, legal claim spending, and supervisor friction—functioning as a premium lead capture widget.
*   **AI Search (AEO) FAQ**: Designed specifically to match the parsing schemas of AI search engines (Perplexity, ChatGPT, Gemini), allowing natural language queries to instantly extract and display HR Surgeons' direct value definitions.

---

## 🛠️ LOCAL DEVELOPMENT & DEPLOYMENT

This project is fully managed using `pnpm` and is configured to compile static assets directly into the `.vercel/output/static` directory for zero-latency Cloudflare Pages hosting.

### 1. Prerequisites
*   Ensure **Node.js 18+** is installed.
*   Install **pnpm** globally: `npm install -g pnpm`
*   Install the Cloudflare **Wrangler CLI** globally: `pnpm add -g wrangler`

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/rj-business-solutions/hr-surgeons.git
cd hr-surgeons

# Install pinned, strict dependencies
pnpm install
```

### 3. Running Locally
```bash
# Start the Next.js development server
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the local instance.

### 4. Build & Production Compilation
```bash
# Run strict TypeScript and Next.js static builds
pnpm build
```

### 5. Deploying to Cloudflare Pages (Production)
```bash
# Authenticate your Cloudflare account
wrangler login

# Deploy static assets directly to the edge network
wrangler pages deploy .vercel/output/static --project-name=hr-surgeons
```

---

## 🔒 SECURITY & COMPLIANCE POSTURE

*   **100% HIPAA Compliance**: All business development templates and data-intake flows are designed around HIPAA administrative, technical, and physical requirements. Refer to `SECURITY.md` for specific policies.
*   **Edge Sandboxing**: Application runs on V8 isolates via Cloudflare, ensuring persistent multi-tenant sandboxing and zero shared server-state memory leakage.
*   **No Secrets in Source**: All API keys (e.g., Stripe, HubSpot) are managed via Cloudflare Secrets (`wrangler secret put [KEY]`) and are never committed to the git history.

---

## 🤝 CONTRIBUTIONS & GOVERNANCE

Please refer to `CONTRIBUTING.md` for our atomic commit standards, branch-protection guidelines, and local development formatting standards.

*RJ Business Solutions - Engineered for Maximum Enterprise Value.*
