# CONTRIBUTING & GOVERNANCE GUIDELINES
## Enterprise Engineering Standards & Atomic Git Workflows

Thank you for contributing to the **HR Surgeons LLC** corporate repository. This project is engineered under strict venture-backed (VC) standards. To maintain codebase health, compile speed, and security, all engineers and automated agents must adhere to these contribution guidelines.

---

## 1. ENGINEERING PREREQUISITES

*   **TypeScript Strict Mode**: The codebase runs under strict Type Safety. Explicitly casting types to `any` is strictly prohibited. All parameters, returns, and API contracts must be fully typed.
*   **Next.js 16 Design Patterns**:
    *   Leverage React Server Components (RSC) by default for pages and non-interactive layout structures.
    *   Isolate client interactivity to low-level leaf components utilizing `'use client'` tags.
    *   Do NOT introduce third-party state managers unless completely necessary. Use Next.js search parameters or lightweight Zustand hooks.
*   **Tailwind CSS v4 Configuration**:
    *   Do NOT create or modify an obsolete `tailwind.config.js` file.
    *   All theme-tokens, gradients, custom fonts, and system overrides must be defined directly inside `@layer base` in the `src/app/globals.css` file.

---

## 2. ATOMIC WORKFLOW & BRANCHING

We utilize a modern branch-protection and pull-request (PR) model:

```
  main (Protected)  ───►  No Direct Commits Permitted
   ▲
   │ (PR Approval)
  feature/ER-123    ───►  Atomic commits & verification builds passing
```

### 2.1 Branch Naming Convention
Create a feature branch from `main` matching this pattern:
*   `feature/er-[ID]-[short-description]` (e.g., `feature/er-402-calculator-tweaks`)
*   `bugfix/er-[ID]-[short-description]` (e.g., `bugfix/er-104-mobile-footer-alignment`)

### 2.2 Atomic Commit Rules
Commits should represent a single, isolated, and functional change. Do not chain unrelated modifications.
*   **Format**: `[type]([component]): [verb] [description]` (e.g., `feat(calculator): calculate correct legal spend metrics`)
*   **Allowed Types**: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`.

---

## 3. COMPILATION & TESTING GATEWAYS

Prior to submitting any Pull Request:
1.  Verify that your code compiles with strict TypeScript typing:
    ```bash
    pnpm tsc --noEmit
    ```
2.  Verify that the Next.js static build completes without warnings:
    ```bash
    pnpm build
    ```
3.  Ensure that there are zero ESLint or formatting warnings in your changes.

*Engineering with Discipline and Enterprise Excellence.*
