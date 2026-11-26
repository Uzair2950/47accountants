# 47accountants — initial architecture and task review

Date: 20 October 2026 (Asia/Karachi). Scope: repository inspection, naming and planning. This is an initial source audit, not a completed production/security audit or browser regression check.

## Verified repository state

| Area | Observed evidence |
| --- | --- |
| Initial local checkout | `D:\Fiscalyn`; requested target `D:\47accountants` |
| Initial remote | `https://github.com/Uzair2950/Fiscalyn.git`; owner will rename in GitHub Settings |
| Git | Branch `main`; starting HEAD `4307f99` (`Deployement issue fixed`) |
| Initial untracked files | Owner's `task.md` and empty `IMPLEMENTATION_PROGRESS.md`; preserve both |
| Frontend | React `^18.3.1`, React DOM `^18.3.1`, React Router `^7.18.4` |
| Build/type tooling | Vite `^7.1.2`, TypeScript `^6.0.3`, npm lockfile; version declarations are not an upgrade recommendation |
| Entry points | `index.html`, `src/main.tsx`, `src/App.tsx`; lazy route components and hydration for pre-rendered HTML |
| Static generation | `vite.ssr.config.ts`, `src/entry-server.tsx`, `src/ServerApp.tsx`, `scripts/prerender.mjs` |
| Build command | `tsc --noEmit && vite build && vite build --config vite.ssr.config.ts && node scripts/prerender.mjs` |
| Existing checks | npm scripts `lint`, `typecheck`, `build`, `check`; no dedicated test runner script |
| Styling | Custom CSS under `src/css`, shared variables in `src/css/theme.css`, Tailwind config; Framer Motion, Lucide, Recharts dependencies |
| SEO/deploy artifacts | `src/lib/seo.ts`, sitemap/robots generation, `public/_headers`, `public/_redirects`; Netlify-compatible syntax, actual live host not verified |
| Integrations | Browser form helper for Web3Forms + hCaptcha; Calendly widget; conversion browser events and optional existing `dataLayer` |
| Backend | No CRM folder, Supabase configuration, migrations, application authentication or payment adapter found |
| Readme | Generic Vite template text and malformed NUL-containing Fiscalyn footer; replace with project-specific setup/navigation |

## Existing visual identity

`src/css/theme.css` defines dark/light variants: gold `#d4af37` in dark mode and `#b89547` in light mode; navy `#1b365d`; dark background `#0f1115`; light background `#f8f9fa`; card surfaces, borders and shadows. Tailwind config names Inter/system sans. Existing logo assets live in `src/assets/image/` including `logo.webp`, `logoSquare.webp` and `LogoBadge.webp`.

These are source observations. Full responsive/contrast/browser assessment, exact component spacing and a reusable token extraction are later design work. No UI assets or styles have been changed for the rename.

## Task review

The task has a coherent product goal: one shared backend serving staff and client experiences; accounting tasks, time, client services, private documents, support and financial workflows. It already requires RLS, financial precision, signed webhooks, upload quarantine, tests and release hardening. Preserve these controls.

The document needs the following decisions before it is executable:

| Gap / conflict | Impact | Resolution / owner input |
| --- | --- | --- |
| “START NOW” and automatic frontend implementation versus latest owner instruction | Could start feature work without agreed needs | Planning-only override; no CRM work authorized by this session |
| Singular `47Accountant`, uppercase heading and old local/repository names | Ambiguous canonical project identity | Normalize project identifier to `47accountants`; legal/display name still needs A1 |
| Existing website assumed already separated | Moving root files can break hosting and scripts | Confirm hosting settings and approve a move plan first |
| Strong Next.js preference versus zero-cost goal | Framework choice commits to a runtime before costs are known | Compare Next.js and Vite alternatives; E1 pending, no silent stack change |
| “Multi-tenant” does not distinguish one practice from many practices | Determines the top-level security boundary and schema | Resolve A4/F1 before schema design |
| Very broad feature catalogue without launch cut | Large dependency chain before useful production work | Owner ranks workflows and approves MVP (B1/B2) |
| Role names without action/resource matrix | Roles alone cannot define database policies | Owner supplies scope/approval matrix (G1/G2) |
| Billing versus accounting system of record unspecified | Risk of duplicate invoice numbers and inconsistent reports | Resolve M1/M5; finalized published reports proposed |
| Documents without scan/operator/retention arrangement | External uploads cannot satisfy existing safety rules | Resolve O/P/R before production uploads |
| Defaults for deadlines/taxes/country absent | Wrong automated financial rules | Owner/jurisdiction reviewer validates rules; no hardcoded assumptions |
| Email and free-tier recovery unspecified | Invitations or restores may fail despite a working UI | Select delivery and dual database/object recovery arrangements |
| Two progress file paths | Sessions can disagree about completion | Root `IMPLEMENTATION_PROGRESS.md` becomes sole canonical progress log |

`requirement.md` provides A–Z questions with START/MODULE/LIVE gates and traceability to the original task. `ideas.md` provides options, official provider references and cost controls. These are reviewed proposals until the owner answers and accepts them.

## Compatibility and migration proposal

Keep the existing website on React/Vite. A separate Next.js CRM can coexist with it; dependencies, routing, environment variables and deployments belong to each application. A separate React/Vite CRM with a trusted function backend is also compatible. Framework choice is pending and no dependencies are installed for either option.

Before moving public website files:

1. Read the latest task, requirements, decisions and progress; confirm that app separation is the authorized task.
2. Obtain actual host base directory, build command, publish path and auto-deploy settings.
3. Establish a recoverable Git checkpoint that includes owner files without pushing; preserve any unrelated work.
4. Run baseline lint/type/build checks and critical browser/form/SEO checks; record existing failures accurately.
5. Agree the `website/`, `crm/` and npm workspace structure; keep website config/assets/scripts together.
6. Move files as one bounded change; update root/workspace scripts and deployment paths. Do not rewrite public routes or visuals.
7. Re-run website checks and compare rendered critical routes and generated SEO artifacts.
8. Prepare rollback and review evidence; deployment needs explicit owner authorization.

No source restructuring or CRM scaffold is part of this session. A GitHub rename must be verified against repository identity before updating origin; do not create a replacement repository or push changes as a substitute.

## Backend proposal pending approval

Use PostgreSQL as system of record; Supabase Auth, RLS and private storage are candidates already preferred by the task. Resolve practice/client organization boundaries before migrations. Apply explicit membership/assignment checks, separate internal versus published records, and test denied access using multiple synthetic tenants/roles.

Sensitive financial changes run in trusted server operations with transactions, exact amounts, authoritative provider events and idempotency. Store document metadata in PostgreSQL; private objects receive opaque keys and quarantine/validation before authorized downloads. Determine independent database/object backups and restore procedure before live customer records.

Detailed schema/policy implementation is not yet approved or designed; Part 7 is an entity proposal, not permission to generate every table immediately.

## Running and deploying applications

Currently, `npm run dev` runs only the root website; `npm run build` generates static website output in `dist`. Existing `npm run preview` previews that output. No CRM command, port, environment or database exists yet.

After approved separation, proposed commands are `npm run dev --workspace website` and `npm run dev --workspace crm`, with different configured ports. These commands are illustrative until workspace/package names are implemented. Deploy website output independently; deploy CRM to the runtime selected after E1/V1. Do not inherit marketing site's public caching/indexing rules for private portal pages.

## Observed follow-up issues (not changed in this review)

- Both `postcss.config.js` and `postcss.config.cjs` exist with different Tailwind plugins; package declarations include Tailwind 3 and the Tailwind 4 PostCSS package. Verify the actual toolchain before changing styling or sharing configuration.
- `.gitignore` currently ignores `.env.example`, contrary to the task's future tracked example-template requirement. Resolve in the approved environment setup task.
- Runtime integrations depend on Web3Forms, hCaptcha and Calendly variables; actual production configuration/delivery was not tested.
- No dedicated CRM test infrastructure or browser regression baseline exists in this audit.
- Actual hosting, DNS, account settings, provider entitlements and data volumes remain unverified.

Verification outcomes, rename status and remaining blockers are recorded in root `IMPLEMENTATION_PROGRESS.md`.
