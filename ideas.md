# 47accountants — implementation options and cost plan

Reviewed: 20 October 2026 (Asia/Karachi). Every idea below is a proposal, not owner approval or an implemented feature. Scope comes from `task.md`; answers belong in `requirement.md`.

## Recommendation to discuss

Keep the existing public website on React/TypeScript/Vite. It already builds static HTML for public routes, so a Next.js rewrite has no established business benefit in this review.

For the separate CRM, Next.js/TypeScript is a reasonable first candidate because it matches the task's preferred stack and provides a place for authenticated server operations and webhooks. Its hosting cost and runtime must be validated before choosing it. React/Vite with Supabase and explicit trusted backend functions is also viable and may make static frontend hosting simpler. Next.js itself is a React framework; the choice concerns application architecture and operation, not leaving React.

No framework makes tenant isolation automatic. Both options need tested database policies, backend permission checks, secure uploads, financial integrity and operational ownership.

## CRM options

| Topic | Separate Next.js CRM | Separate React/Vite CRM + trusted backend functions |
| --- | --- | --- |
| Existing marketing website | Keep its current stack | Keep its current stack |
| Portal frontend | App Router, TypeScript; server/client boundaries | React Router, TypeScript; client application |
| Sensitive business operations | Server Actions / Route Handlers plus database transactions and RLS | Backend functions / database RPC with authorization, transactions and RLS |
| Frontend hosting | Needs a compatible server runtime for server features | Static assets can be hosted separately from backend functions |
| Payments / webhooks | Verified server routes | Verified backend function endpoints |
| Cost risk | Runtime CPU, requests, adapter compatibility and paid-plan terms | Function/email/storage quotas and maintaining explicit API boundaries |
| Implementation complexity | Server/client caching and session handling; runtime compatibility | Client/server API contract, token handling and additional function deployment |
| SEO in authenticated portal | Little business value; private pages should not be indexed | Same |
| Best fit | Task's preferred integrated application model if runtime/budget fit | Strong candidate if low frontend hosting cost is the leading constraint |
| Approval needed | Requirement E1, E3, V1 | Requirement E1, E3, V1; adjust task's Next.js-specific instructions |

Next.js static export cannot provide Server Actions, request-dependent route handlers or runtime cookie handling. Do not combine a static-only deployment promise with an architecture relying on these server features. [Next.js static export documentation](https://nextjs.org/docs/app/guides/static-exports)

Cloudflare's current Next.js guide recommends its vinext path and documents OpenNext for existing applications with compatibility gaps. Treat either route as a candidate requiring a version-specific compatibility test, not a guaranteed drop-in deployment. A conventional compatible Node runtime is another option to cost. [Cloudflare Next.js guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)

## Backend and separation proposal

- Use Supabase PostgreSQL/Auth as the current backend candidate already named in `task.md`. Approve account, region, limits and recovery strategy first.
- Model the accounting practice and its client businesses explicitly. A single practice with many clients differs from SaaS serving multiple independent practices; resolve requirement A4 before schema work.
- Share one backend across staff and client portals, with explicit memberships and staff assignments. Apply tenant and visibility checks in database policies and every privileged server operation. Hiding navigation does not enforce access.
- Give server-only credentials to narrow trusted functions. Ordinary browser access uses publishable configuration with RLS; do not route all requests through a privileged key that bypasses isolation.
- Keep document metadata in PostgreSQL and objects in private storage. Add a small storage adapter at the upload/download boundary, allowing later R2 migration if justified.
- Start with one CRM application containing separated staff/client layouts. Separate applications are needed for website versus CRM; separate staff and client codebases are not yet justified.
- Propose npm workspaces only when app separation is approved. Extract shared theme tokens after the existing website regression baseline; avoid creating a large component package before two consumers need it.

Proposed later structure:

```text
47accountants/
  website/                       existing React/Vite app, moved only after approval
  crm/                           chosen standalone CRM
  packages/shared-theme/         only actual shared tokens/components
  packages/shared-types/         only actual shared contracts
  supabase/migrations/
  supabase/seed/                  synthetic data only
  docs/
  task.md
  requirement.md
  ideas.md
  IMPLEMENTATION_PROGRESS.md
  package.json                   workspace commands after separation
```

Today the website still lives at the repository root. The diagram is a plan.

## Free-tier facts checked against official sources

These are published allowances, not account-specific entitlement, a production quote or a promise of zero bills. Recheck at provider selection and release; inspect commercial terms, region, billing activation and all runtime limits. No account or paid service was created in this review.

| Service | Published allowance / restriction | Implication for this project |
| --- | --- | --- |
| Supabase Free | 500 MB database, 1 GB file storage, 50,000 monthly active users, 5 GB egress plus 5 GB cached egress; two active projects; inactivity pausing after one week | Candidate for synthetic development/pilot; document volume, egress, recovery and availability can constrain production |
| Supabase Pro | Published starting price $25/month; additional project/usage costs apply | Possible production path only after cost and recovery requirements are agreed |
| Vercel Hobby | Personal, non-commercial use only | Exclude it from the commercial CRM's free production plan; evaluate a suitable commercial plan separately |
| Cloudflare Workers Free | 100,000 requests/day and 10 ms CPU per invocation | Test actual server workloads; exceeding CPU/request limits breaks the free assumption |
| Cloudflare R2 Standard | 10 GB-month storage, 1 million Class A and 10 million Class B operations/month included; no Internet egress charge | Candidate if private document storage outgrows initial storage; operations, excess storage and surrounding compute can still cost money |

Sources: [Supabase pricing](https://supabase.com/pricing), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [R2 pricing](https://developers.cloudflare.com/r2/pricing/).

Supabase's default SMTP only sends to project-team addresses and currently allows two messages/hour; it is a testing service without a delivery SLA. Production invitations/password resets require an approved SMTP arrangement with domain configuration. In-app notifications can reduce routine email volume, but cannot substitute for a reliable account recovery channel. [Supabase SMTP documentation](https://supabase.com/docs/guides/auth/auth-smtp)

Database backups do not include Storage API objects. Plan independent encrypted database exports and object backups, and test restoring both. Free-project recovery must be designed explicitly rather than assumed to match paid daily backups. [Supabase backup documentation](https://supabase.com/docs/guides/platform/backups)

## What “zero-cost production” can reasonably mean

We can aim for $0 incremental infrastructure during local development and a limited pilot within approved allowances. We cannot promise permanent $0 operation for sensitive financial records before workload, retention, scan, email and recovery requirements are known. Existing domain/mailbox charges, payment fees and operational labor remain costs even if frontend hosting is free.

Proposed cost register to complete after owner answers:

| Cost area | Current decision | Needed before selection | Failure/upgrade trigger |
| --- | --- | --- | --- |
| Website hosting | Existing host unidentified | Current plan and deploy settings | Plan restrictions or build/traffic limits |
| CRM runtime | Pending framework/runtime approval | Request rate, CPU, provider commercial terms | Incompatible features or insufficient allowance |
| Database/auth | Supabase candidate | Size/growth, region, recovery, activity | Capacity, availability or backup requirements exceed free plan |
| Private document storage | Supabase candidate; R2 alternative | Upload/retention/download volumes | Storage, request or egress budget reached |
| Email | Provider not chosen | Domain, auth/notification volume, delivery needs | Delivery restrictions, rate cap or poor reliability |
| Malware scanning | No arrangement configured | Private processing, compute, size and region | No trustworthy scanner: external production uploads blocked |
| Backups | No arrangement configured | RPO/RTO, destination, operator and keys | Missed backup, restore failure or inadequate retention |
| Payments | No provider selected | Merchant eligibility, methods and fees | Real money remains disabled until verified and authorized |
| Monitoring/jobs | No arrangement configured | Alert recipients and schedule volumes | Missed jobs, failed alerts or quota pressure |
| Domain and support | Existing arrangements unknown | Renewal, mailbox and operator costs | Expiry or absence of operational coverage |

Suggested alert thresholds are 60%, 80% and 95% of each selected allowance. They require owner agreement and a named recipient. Alerts do not create a spending cap; verify provider enforcement and approval for overages.

## Ideas that reduce cost without removing required controls

1. **Deliver a narrow operational pilot.** Start with invitations, roles, assigned client records and one staff task workflow. Add document exchange only after private storage/validation is ready. This tests real work before advanced dashboards and payment integration.
2. **Use records already captured.** Generate dashboard counts from authorized task/service data. Add charts when the underlying workflow produces trustworthy data; avoid speculative analytics.
3. **Prefer in-app events and digest email.** Keep auth/recovery and critical operational alerts reliable; defer optional SMS/WhatsApp and paid notification tools unless requested.
4. **Use selective refresh/realtime.** Subscribe only to relevant user/organization changes. Avoid every dashboard continuously polling every table.
5. **Paginate and index from real queries.** Keep lists bounded, use role-filtered aggregates, lazy-load charts and avoid fetching all documents just to display totals.
6. **Control uploads before paying to store them.** Agree type/size/count quotas, reject duplicates within the same authorized client where appropriate, and avoid global deduplication that can reveal another client's files.
7. **Keep original financial documents intact.** Do not discard originals or overwrite them with lossy compression for cost savings. Optimize derived previews separately; apply approved retention rather than arbitrary deletion.
8. **Publish finalized accounting reports.** Use permission-controlled files from the established accounting system initially. Building a new general ledger is a different product and a substantial correctness burden.
9. **Reuse ticket conversations for early communication.** If approved, one well-controlled conversation model can cover support replies and related requests before adding independent live chat.
10. **Delay OCR/AI and external integrations.** Manual review and approved CSV import/export may cover early needs. Add automation only for measured demand and with a private-data processing decision.
11. **Run synthetic tests locally.** Use local database/emulators where feasible; keep staging and production isolated. Do not save money by testing against real customer data.
12. **Design recurring jobs for retries.** Unique occurrence keys, idempotent actions, execution logs and missed-run recovery prevent duplicate tasks and collections when a scheduler retries or resumes after an outage.
13. **Reuse existing paid allowances cautiously.** The business may already own suitable email, storage or hosting. Validate security, terms and recovery before consolidating.
14. **Keep standard data/export formats.** SQL migrations, explicit provider interfaces and documented exports reduce later migration work without adding a multi-provider system prematurely.

## Ideas not yet justified by the task

Do not add microservices, Kubernetes, a general ledger, bank feeds, OCR/AI, statutory filing integrations, multiple CRM frontend deployments, mobile apps or paid enterprise services without an agreed requirement and tradeoff review. These are examples for scope control, not a proposed backlog.

## Proposed delivery gates

| Gate | Evidence required | Decision |
| --- | --- | --- |
| Discovery | START answers, accepted scope, framework/runtime comparison and permission boundaries | Owner approves one next phase |
| App separation | Recoverable checkpoint, known hosting paths, website baseline and approved move plan | Owner approves restructuring |
| Foundation | Synthetic identities, membership model, RLS and rejected cross-tenant access tests | Approve first functional workflow |
| Document pilot | Private storage, trusted scanning, permissions, retention and recoverability | Approve external upload pilot |
| Billing pilot | Authoritative invoice source, exact arithmetic, correction policy and reconciled examples | Approve billing module |
| Payment pilot | Eligible provider, sandbox events/retries, signed webhooks and idempotency | Separate approval for live money movement |
| Production | Acceptance tests, email, restore drill, monitoring, operator, budget and rollback | Explicit release authorization |

The owner's decisions replace proposals in `task.md`; completed evidence belongs in `IMPLEMENTATION_PROGRESS.md`.
