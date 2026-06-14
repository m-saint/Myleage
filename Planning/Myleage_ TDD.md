# **Technical Design Document: Myleage**

## **1\. Project Overview**

Myleage is a masterclass in pure, vanilla SvelteKit architecture, designed to showcase advanced UX Engineering capabilities. It acts as a bridge between design and frontend implementation, emphasizing clean architecture, bleeding-edge Svelte features, and strict adherence to user experience heuristics without relying on third-party runtime bloat.  
**Core Objective:** Create a highly performant, mobile-friendly, accessible, and easily readable application that serves as a living portfolio piece for UX Engineering best practices.

## **2\. Immutable Architectural Directives**

*These are absolute constraints. Under no circumstances should code be written that violates these rules.*

* **Framework:** SvelteKit (Svelte 5+).  
* **Rendering Strategy:** Pure Static Site Generation (SSG) using @sveltejs/adapter-static. The app must output pre-rendered HTML/CSS/JS with no Node.js backend requirement.  
* **Modern Paradigms Only:** The codebase must strictly utilize modern Svelte features.  
  * Use **Runes** ($state, $derived, $effect, $props) instead of legacy reactivity.  
  * Use **Snippets** ({@render …}) for component composition and templating.  
* **Zero Runtime Dependencies:** Absolutely no external runtime libraries (e.g., no Tailwind, no component libraries, no third-party state managers).  
  * *Constraint:* package.json must have an empty dependencies object.  
  * *Exception:* devDependencies are permitted strictly for build steps, testing, and formatting.  
* **Deployment:** Modern, native GitHub Pages deployment via GitHub Actions.

## **3\. Tech Stack & Tooling**

| Category | Tool | Purpose |
| :---- | :---- | :---- |
| **Core Framework** | SvelteKit (Svelte 5\) | Component creation, routing, and reactivity. |
| **Adapter** | @sveltejs/adapter-static | Pre-rendering pages for GH Pages deployment. |
| **Styling** | Vanilla CSS | Scoped Svelte styles \+ global CSS variables. |
| **E2E Testing** | Playwright | Simulating user flows and testing core interactions. |
| **Unit Testing** | Vitest | Testing isolated business logic and helper functions. |
| **Linting/Formatting** | ESLint | Enforcing readability and stylistic standards. |

## **4\. UX & Design Engineering Philosophy**

The development lifecycle strictly separates design from implementation to ensure thoughtful UX architecture.

### **4.1 Design-First Implementation**

* **Figma Mockups:** No UI code is written until a high-fidelity Figma mockup exists.  
* **Nielsen Heuristics:** The UI must maintain full compliance with the 10 Usability Heuristics (e.g., visibility of system status, error prevention, user control, and freedom).  
* **WCAG Accessibility:** Spiritual alignment with WCAG standards. Semantic HTML (\<dialog\>, \<nav\>, \<button\>) and native ARIA attributes must be used effectively, scoped to the limitations of an SSG app with no external accessibility libraries.

### **4.2 Code Clarity & Documentation**

* **Human-Readable Structure:** Files and directories must be intuitively named. Logic should be broken down into composable functions.  
* **In-Line Documentation:** Code must be heavily commented. Comments should explain the *why* (architecture philosophy) rather than the *what* (which the code should express natively).  
* **Architectural Diagram:** A living Markdown or visual document must be maintained in the repo explaining data flow and component hierarchy.

## **5\. Quality Assurance & CI/CD**

Code cannot be merged or deployed unless it passes a strict, automated pipeline.

* **End-to-End (E2E) Testing:** \* Written immediately after core interaction flows are defined.  
  * Treated as immutable standards: they ensure future code does not break fundamental UX flows. Altered only when a flow is fundamentally redesigned.  
* **Unit Testing:** \* Highly specific tests for pure functions and core business logic. Added incrementally with new features.  
* **Readability & Standard Enforcement:** \* Use aggressive ESLint rules to enforce cyclomatic complexity limits, naming conventions, and comment requirements. This acts as a realtime measure to block unreadable code.  
* **Continuous Integration (GitHub Actions):** \* On pull\_request to the main branch, the Action will run Linting \-\> Unit Tests \-\> E2E Tests.  
  * Deployment to GitHub Pages *only* triggers if all preceding steps exit with code 0\.

## **6\. Proposed Directory Structure**

This structure ensures separation of concerns and immediate discoverability.  
`/`  
`├── .github/`  
`│   └── workflows/`  
`│       └── deploy.yml        # CI/CD and GH Pages deployment`  
`├── src/`  
`│   ├── app.html              # Base HTML template`  
`│   ├── app.css               # Global CSS variables and resets`  
`│   ├── lib/`                    
`│   │   ├── components/       # Reusable UI (Buttons, Modals) - Pure CSS/Svelte`  
`│   │   ├── utils/            # Pure functions and business logic (Vitest targets)`  
`│   │   └── styles/           # Shared CSS utilities or mixins`  
`│   └── routes/               # SvelteKit file-based routing`  
`│       ├── +layout.svelte    # Master layout`  
`│       └── +page.svelte      # Homepage entry`  
`├── tests/`  
`│   ├── e2e/                  # Playwright E2E tests`  
`│   └── unit/                 # Vitest unit tests`  
`├── static/                   # Static assets (images, fonts, favicon)`  
`├── svelte.config.js          # Configured with adapter-static`  
`└── package.json              # STRICTLY NO 'dependencies'`  
