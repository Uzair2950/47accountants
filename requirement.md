# 47accountants — owner requirements, A–Z

Prepared: 20 October 2026 (Asia/Karachi). Status: awaiting owner answers.

This is the information and access checklist for delivering the website and the staff/client CRM described in `task.md`. It covers discovery, implementation, testing, launch and operation. It does not authorize implementation, provider purchases or deployment. New requirements discovered during delivery must be added here and agreed with the owner.

## How to use this file

- Fill in `Owner answer` beneath each section. Use the item IDs so answers can be tracked.
- `START`: needed before CRM scaffolding or restructuring. `MODULE`: needed before its feature is built. `LIVE`: needed before production release of the relevant feature.
- `Unanswered` means no business decision has been made. Recommendations in `ideas.md` are proposals.
- You do not need every answer today. Complete the START items first, then answer each module's questions before its work begins.
- Supply anonymized examples and synthetic users. Do not place customer documents, tax identifiers, passwords, MFA codes, API secrets or payment credentials in these Markdown files or chat. Configure secrets in local ignored environment files or the approved hosting secret store; invite collaborators with the minimum access needed.
- Record each accepted decision in `task.md` and its dated outcome in `IMPLEMENTATION_PROGRESS.md`. An unanswered item remains open; elapsed time is not approval.

## Already established

| Item | Evidence / status |
| --- | --- |
| Project identifier | `47accountants`, requested by owner; separate from the legal company name below |
| GitHub repository | Owner renamed to `Uzair2950/47accountants`; verified same repository ID; local origin updated |
| Local directory | Package name updated; folder rename to `D:\47accountants` blocked by an open process; checkout remains `D:\Fiscalyn` |
| Existing website | React 18 + TypeScript + Vite; React Router; static HTML build |
| Public domain | `https://47accountants.com`, stated in task and configured in source; hosting account not inspected |
| Intended CRM domain | `https://portal.47accountants.com`, proposed in task; DNS and deployment not configured here |
| Required experiences | Staff/management/admin and client portals with shared relational backend |
| Cost preference | Free/open-source first; no assumption that all production services can stay free |
| Working rule | Follow owner needs and agreed tasks; no independent feature implementation |
| Current implementation | Public website exists; no CRM, database, auth or payment integration found in repository |

## First answers to provide

1. A1–A4: legal identity, countries, decision maker and single-practice versus SaaS scope.
2. B1–B4: launch priorities, scope exclusions, pilot group and target date.
3. C1–C3: starting staff/client numbers, growth and upload estimates.
4. D1–D3: current hosting/DNS owner and GitHub rename status.
5. E1: choose the proposed Next.js CRM or React/Vite alternative after reviewing `ideas.md`.
6. F1–F3: practice/client organization structure, multiple businesses and assignment boundaries.
7. G1–G2: initial roles and who may see/change which records.
8. O1 and O4: data location requirements and the person approving privacy/retention policy.
9. V1–V3: strict zero-spend versus approved monthly ceiling, billing alerts and account ownership.
10. Z1: authorize one clearly scoped next phase when ready.

## A — Authority, business identity and markets

Trace: task Parts 1, 3, 6, 12.

- **A1 [START]** Confirm legal trading entity, registered name, trading display name, company number, registered/billing address and invoice contact. Is `47accountants` only the project identifier or also the exact preferred visible brand?
- **A2 [START]** Which countries does the practice operate from and serve? Which tax regimes, currencies, languages, business time zone and accounting calendar apply? Do not infer jurisdiction from the domain.
- **A3 [START]** Name the owner who approves scope, architecture, spending, releases and production financial actions; identify a deputy and module reviewers.
- **A4 [START]** Is this one accounting practice serving many client businesses, or a SaaS product for multiple independent accounting practices? Are branches/franchises separate security boundaries?
- **A5 [MODULE]** Supply verified brand assets and approved legal/contact wording; flag website claims that need evidence before reuse.

Owner answer: Unanswered.

## B — Boundaries, priorities and launch scope

Trace: task Parts 3–6, 9, 14.

- **B1 [START]** Rank the first three workflows to launch: staff tasks, client records, document requests, support, billing, payments or something already in `task.md`.
- **B2 [START]** Confirm MVP inclusions, later features and explicit exclusions. Are advanced timeline/workload, subscriptions, chat, reporting and payment integrations required at first launch?
- **B3 [START]** Identify an internal pilot owner, staff group and later client pilot group; use synthetic identities initially.
- **B4 [START]** Give the desired pilot/launch dates and dependencies. State whether quality gates or launch date take precedence if scope must shrink.
- **B5 [MODULE]** Provide one real workflow description and measurable acceptance outcome for each selected module; anonymize all examples.

Owner answer: Unanswered.

## C — Capacity and usage assumptions

Trace: task Parts 2, 8, 11, 14.

- **C1 [START]** Staff, managers, client businesses, client users and simultaneous users at launch.
- **C2 [START]** Expected totals at 3 and 12 months; typical tasks, invoices, messages and notifications each month.
- **C3 [START]** Expected uploads per client/month, typical and maximum file sizes, current historical document volume and download frequency.
- **C4 [MODULE]** Expected busy periods, bulk imports and reporting workloads; which operations must remain fast?
- **C5 [LIVE]** Agree measurable page/action latency, acceptable downtime and load-test scenarios. State who accepts the results.

Owner answer: Unanswered.

## D — Domains, repository and current deployment

Trace: task Parts 1, 2, 15.

- **D1 [START]** Name the existing hosting provider, connected repository/branch, build command, publish folder, auto-deploy behavior and account owner. Provide configuration screenshots or nonsecret settings if access is unavailable.
- **D2 [START]** Name the domain registrar and DNS provider; identify who can create the portal subdomain, verify email DNS and change records.
- **D3 [START]** Rename completed by owner and verified: GitHub `Uzair2950/Fiscalyn` is now `Uzair2950/47accountants`, with the same repository ID and updated local origin. Still confirm repository privacy, collaborators and branch protections; account settings were not audited.
- **D4 [LIVE]** Confirm marketing site and portal URL choices, canonical redirects, preview/staging URLs and whether previews must require authentication.
- **D5 [LIVE]** Identify repository-linked hosting, webhooks, badges, integrations and CI secrets that need verification after rename. Authorize updates separately if needed.

Owner answer: Netlify is the hosting Provider, Main Branch is the connected repository, I just do git push and the build get deployed automatically,Owner of Netlify account is "uzair2950" "Uzair Muhammad" "DevShogun" "Head Developer", GitHub rename handled by owner and verified. Remaining hosting/DNS/access settings unanswered.

## E — Engineering architecture decision

Trace: task Parts 1, 2, 7, 14.

- **E1 [START]** Choose CRM approach after reviewing `ideas.md`: Next.js/TypeScript (task preference) or separate React/Vite/TypeScript app with trusted backend functions. Existing public website stays React/Vite in either option.
- **E2 [START]** Approve the proposed separate `website/` and `crm/` structure and a scoped migration plan before files are moved. May npm workspaces be introduced at that stage?
- **E3 [START]** Confirm Supabase PostgreSQL/Auth as the backend candidate, account ownership and acceptable hosting regions. Final provider selection depends on capacity, recovery and privacy answers.
- **E4 [MODULE]** Confirm development OS, supported Node/npm tooling, availability of Docker for a local Supabase environment and who maintains the project after handover.
- **E5 [LIVE]** Approve runtime/hosting compatibility evidence, pinned supported versions and deployment configuration before production setup.

Owner answer: Unanswered.

## F — Firm, client and organization boundaries

Trace: task Parts 3, 4, 5, 7.

- **F1 [START]** Define the accounting practice boundary and the client-business boundary. Can staff belong to multiple practices if SaaS is intended?
- **F2 [START]** Can one client user manage several businesses? Can one business have several admins, contacts and accountants? Define who can switch organizations.
- **F3 [START]** Should employees see only assigned clients? Define manager/team scope and explicit director/admin access exceptions.
- **F4 [MODULE]** Define client lifecycle: prospect, onboarding, active, paused, offboarded; who may archive, reopen, transfer or delete records?
- **F5 [MODULE]** List mandatory/optional client/contact fields, uniqueness rules and sensitive fields requiring extra protection or masking.

Owner answer: Unanswered.

## G — Granular permissions and approvals

Trace: task Parts 3–5, 7, 12.

- **G1 [START]** Map actual job titles to proposed roles: super admin, director, manager, team lead, employee, client admin and client user. Remove unnecessary roles.
- **G2 [START]** Provide a permission matrix for view/create/edit/assign/review/export/archive across clients, tasks, documents, tickets, time, invoices, payments, users and settings. Include staff-only versus client-visible access.
- **G3 [MODULE]** Who can publish reports, approve tasks, amend time entries, issue/void invoices, grant credit, approve refunds and invite users? Define amount thresholds and whether dual approval is needed.
- **G4 [MODULE]** Can a manager approve their own work? Who can reassign clients or access another employee's workload/performance information?
- **G5 [LIVE]** Define emergency administrator access, audit review ownership, offboarding/revocation timing and whether staff impersonation is allowed; default proposal is no impersonation.

Owner answer: Unanswered.

## H — Human identity, invitations and security

Trace: task Parts 4, 6, 12.

- **H1 [MODULE]** Staff/client invitation rules: invite only, registration exceptions, approved email domains, expiry and who may resend/cancel.
- **H2 [MODULE]** MFA requirements for staff, admins and clients; session duration, idle timeout, session revocation and shared-device expectations.
- **H3 [MODULE]** Initial administrator identity and secure bootstrap owner; account recovery approver and process. Configure credentials outside this file.
- **H4 [MODULE]** Requirements for email changes, password resets, account suspension, reactivation and removal of a user's last admin membership.
- **H5 [LIVE]** Test identities for each role, invited-user access and recovery; owner signs off the access matrix using synthetic data.

Owner answer: Unanswered.

## I — Intake, onboarding and existing data

Trace: task Parts 5–7, 9.

- **I1 [MODULE]** Describe client intake from lead to active client, required checks, engagement acceptance and onboarding owner. Are KYC/AML or e-signature integrations required, or handled elsewhere?
- **I2 [MODULE]** Identify current systems and formats: spreadsheets, accounting tools, CRM, shared drives and email. Supply column headers and anonymized representative rows.
- **I3 [MODULE]** State records/history to import, duplicate-matching rules, opening balances, external IDs and who resolves conflicts.
- **I4 [LIVE]** Approve migration mapping, dry-run reconciliation, backup, cutover window, freeze rules and rollback procedure before a real import.
- **I5 [MODULE]** Define data export/offboarding format and who owns the customer relationship/data if multiple practices are supported.

Owner answer: Unanswered.

## J — Jobs, tasks and review workflow

Trace: task Part 5 Modules 1–2, 4; Part 9.

- **J1 [MODULE]** Supply 2–3 accounting workflow templates with steps, service, accounting period, assignee/reviewer, due-date offsets, estimates and required files.
- **J2 [MODULE]** Approve task states and a transition matrix, including who may complete, cancel, reopen, bypass review or move a blocked task.
- **J3 [MODULE]** Define task numbering, priorities, assignment rules, subtasks, dependencies, checklists, bulk changes and client-visible progress.
- **J4 [MODULE]** Define recurrence behavior for weekends/holidays, timezone/DST, missed jobs, service pauses and template changes. Identify who validates deadline rules.
- **J5 [MODULE]** Rank board/list/calendar/timeline/workload/saved-view requirements; specify notification and escalation recipients.

Owner answer: Unanswered.

## K — Keeping time, teams and workload

Trace: task Part 5 Modules 3–5, 10.

- **K1 [MODULE]** Team hierarchy, managers, working hours, part-time capacity, holidays and leave handling; name authoritative source for staff data.
- **K2 [MODULE]** Single active timer per employee or multiple? Rules for breaks, overnight work, idle sessions, manual correction and overlap prevention.
- **K3 [MODULE]** Time rounding, billable categories/rates, timesheet periods, submission deadlines, approval and locked-period corrections.
- **K4 [MODULE]** Agree definitions of productivity/utilization/profitability, who sees individual metrics and how employees are informed about time tracking.
- **K5 [MODULE]** Are payroll/HR functions outside scope? Identify any requested staff costs and privacy restrictions before profitability reports are designed.

Owner answer: Unanswered.

## L — Lines of service, subscriptions and pricing

Trace: task Part 5 Module 6; Part 6 Modules 1–2.

- **L1 [MODULE]** Supply service catalogue: name, description, deliverables, frequency, turnaround, currency, price and tax treatment; distinguish website marketing prices from agreed client prices.
- **L2 [MODULE]** Define subscription states, start/end dates, renewal, cancellations, pauses, notice periods and service activation conditions.
- **L3 [MODULE]** Define discounts, trials, proration, price changes, grandfathered pricing and optional extras, if needed for MVP.
- **L4 [MODULE]** Should assigning a service generate recurring tasks/document requests? Who approves templates and exceptions?
- **L5 [MODULE]** Clarify whether clients can buy/change services themselves or only request a staff-managed change.

Owner answer: Unanswered.

## M — Money, invoices and statements

Trace: task Parts 6–7, 9, 13.

- **M1 [MODULE]** Is the CRM the invoice system of record or a viewer/synchronizer for Xero/QuickBooks/Sage/another existing billing system? Identify which system issues official invoice numbers.
- **M2 [MODULE]** Provide an anonymized invoice, credit note, receipt and account statement; legal invoice fields, numbering/year resets, currency, tax codes, rounding and payment terms need owner validation.
- **M3 [MODULE]** Rules for partial/overpayments, credits, deposits, write-offs, refunds, reversals, late charges and multi-currency; say which are excluded initially.
- **M4 [MODULE]** Define invoice approval/issuance, immutable history, voiding, correction and opening-balance reconciliation with accounting records.
- **M5 [MODULE]** Should P&L/balance-sheet reports be published files from accounting software or calculated from a ledger? Proposal: published finalized files only; building a general ledger is outside the current CRM scope unless explicitly added.
- **M6 [LIVE]** Supply expected financial test cases and reconciled totals, accepted by the billing owner before financial workflows go live.

Owner answer: Unanswered.

## N — Notifications, tickets and messaging

Trace: task Part 5 Module 8; Part 6 Modules 8–10; Part 11.

- **N1 [MODULE]** Choose MVP channels: in-app, email, and any later SMS/WhatsApp. Define event-to-recipient matrix, client/staff visibility and opt-out rules.
- **N2 [MODULE]** Approved sender/support addresses, reply-to, email templates, branding, languages, escalation rules, digest frequency and quiet hours.
- **N3 [MODULE]** Ticket categories, priorities, statuses, queues, assignment, response targets, reopening and archive rules. Should email replies create/update tickets?
- **N4 [MODULE]** Messaging participants, read indicators, staff-only notes, edit/delete policy, attachment rules and retention. Confirm whether a shared ticket conversation can satisfy early messaging needs.
- **N5 [LIVE]** Provide or authorize a production email provider with sending-domain verification; nominate who can add SPF/DKIM/DMARC records and review delivery failures.

Owner answer: Unanswered.

## O — Obligations, privacy and data residency

Trace: task Parts 8, 12, 14.

- **O1 [START]** Required/forbidden regions for database, documents, email, logs, backups and support access; identify contractual client restrictions and cross-border access requirements.
- **O2 [MODULE]** Name the qualified business/legal reviewer for applicable privacy, accounting, tax, employment and payment obligations. Supply approved policy requirements; software implementation alone does not establish compliance.
- **O3 [LIVE]** Approved privacy notice, terms, engagement/consent wording, processor agreements, subprocessor list and cookie policy where applicable.
- **O4 [START]** Name the retention/privacy decision maker; provide retention periods by record class before document deletion/backup rules are implemented.
- **O5 [LIVE]** Define access/export/correction/erasure requests, legal holds, complaint ownership, breach escalation and required response deadlines as validated by your reviewer.

Owner answer: Unanswered.

## P — Private documents and validation

Trace: task Part 5 Module 7; Part 6 Modules 6–7; Part 8.

- **P1 [MODULE]** Approved file categories/extensions, maximum per-file/per-request sizes, batch limits and per-client quotas. Identify encrypted PDFs, password-protected archives or spreadsheets with macros that must be rejected or handled specially.
- **P2 [MODULE]** Define internal/client visibility, reviewer, publish permissions, requests/statuses, document versions and category/accounting-period metadata.
- **P3 [MODULE]** Choose a trustworthy malware-scanning/validation arrangement and its operator, supported size/format limits, region, retry/failure handling and budget. Confidential files must not be sent to public scanning services without an approved processing arrangement.
- **P4 [MODULE]** Confirm storage provider after volume/residency analysis; direct uploads must remain private/quarantined until approved validation completes.
- **P5 [LIVE]** Approve retention, deletion/hold policy, version cleanup, signed-download expiry and audit-access policy. External production uploads stay disabled until scanning and isolation tests pass.

Owner answer: Unanswered.

## Q — Quality, accessibility and acceptance

Trace: task Parts 10, 12–14.

- **Q1 [MODULE]** Supported browsers/devices, keyboard/screen-reader requirements, accessibility target and preferred desktop/mobile workflows.
- **Q2 [MODULE]** Name business testers for staff, manager, billing and client flows; provide synthetic scenarios with expected results and rejected-access cases.
- **Q3 [MODULE]** Approve per-feature acceptance criteria: permissions, persistence, validation, errors, responsive behavior, audit events and successful tests. UI-only completion is insufficient.
- **Q4 [LIVE]** Agree release-blocking severity, security review ownership and acceptance record. Cross-tenant access, financial correctness and credential leakage are release blockers.
- **Q5 [LIVE]** Confirm automated check/CI policy, who resolves failures and how failed production releases are rolled back.

Owner answer: Unanswered.

## R — Recovery, backups and retention operations

Trace: task Parts 8, 14–15.

- **R1 [MODULE]** Maximum acceptable data loss (RPO) and maximum recovery time (RTO); acceptable downtime when a free provider pauses or has an outage.
- **R2 [MODULE]** Backup frequency, independent encrypted destination, key ownership, retention and budget for both database and document objects.
- **R3 [LIVE]** Name backup/restore operator and deputy; approve a restore drill in an isolated environment, including links between restored metadata and files.
- **R4 [LIVE]** Define backup failure alerts, recovery runbook, lost-account/key recovery and periodic restore-test schedule.
- **R5 [LIVE]** Define how deletion requests, legal holds and retention interact with backups. A database-only backup does not recover stored documents.

Owner answer: Unanswered.

## S — Systems and external integrations

Trace: task Parts 2, 6, 9, 15.

- **S1 [MODULE]** Identify accounting, calendar, email, document, CRM and payment systems already in use and which integrations are essential versus later.
- **S2 [MODULE]** For each integration: system of record, read/write scope, sync direction, field mapping, external ID, frequency, retries, duplicate handling and manual reconciliation owner.
- **S3 [MODULE]** Provide nonsecret sandbox account/project identifiers and documentation; configure actual credentials through approved secret stores with minimum scopes.
- **S4 [MODULE]** Do you require bank feeds, OCR/AI extraction, statutory filings, electronic signatures, mobile apps or offline behavior? These are scope changes unless already agreed; do not add them silently.
- **S5 [LIVE]** Approve provider terms, data processing, rate limits, webhook destinations, failure alerts and credential rotation/offboarding ownership.

Owner answer: Unanswered.

## T — Transactions and Direct Debit

Trace: task Part 6 Modules 3–5; Parts 7, 9, 14 Phase 8.

- **T1 [MODULE]** Practice settlement country, legal merchant entity, bank/currency eligibility, client countries and existing payment provider. No raw bank credentials are needed by the application.
- **T2 [MODULE]** Required payment methods, one-off versus recurring collection, mandates, fees, minimum amounts and collection timing. Who approves provider selection and transaction costs?
- **T3 [MODULE]** Rules for failed collections, retries, cancellation, refunds, chargebacks/disputes and customer notices; identify their owner and approver.
- **T4 [MODULE]** Provide sandbox access via the secure configuration process and expected webhook/settlement/reconciliation scenarios.
- **T5 [LIVE]** Complete merchant verification and configure production secrets; approve sandbox evidence and explicitly authorize live collection/refund capability separately from deployment.

Owner answer: Unanswered.

## U — User experience and brand acceptance

Trace: task Parts 1, 5–6, 10.

- **U1 [MODULE]** Confirm use of existing gold/navy branding and logo; choose preferred CRM light/dark defaults and whether both are launch requirements.
- **U2 [MODULE]** Name the design approver and supply key staff/client workflows, table columns, dashboard priorities and terminology.
- **U3 [MODULE]** Confirm which public-site pages/forms must remain unchanged; identify any approved portal login link placement.
- **U4 [MODULE]** Agree responsive priorities, empty/loading/error content, onboarding copy, date/number/currency formats and translations if needed.
- **U5 [LIVE]** Approve staff/client usability walkthroughs using real task sequences with synthetic records.

Owner answer: Unanswered.

## V — Vendor accounts, budgets and cost controls

Trace: task Part 2, Parts 8, 11, 14.

- **V1 [START]** Is $0 a hard monthly ceiling or a development preference? Give an approved production budget and currency, including the threshold for requesting an upgrade.
- **V2 [START]** Who receives quota/cost alerts and approves overages? Is adding a billing card acceptable? Identify accounts that must never allow automatic paid usage.
- **V3 [START]** Confirm all vendor accounts remain business-owned, with recovery contacts/MFA and least-privilege collaboration rather than shared passwords.
- **V4 [MODULE]** List existing paid/unused hosting, mailbox, storage, backup or security allowances we may reuse after checking terms and limits.
- **V5 [LIVE]** Approve a dated per-provider cost register including commercial use, quotas, data location, expiry, pause behavior, overage triggers and exit plan. Domain renewal, transaction fees and operational labor are separate costs.

Owner answer: Unanswered.

## W — Website preservation and separation

Trace: task Part 1, Parts 2, 14–15.

- **W1 [START]** Confirm the public website stays React/Vite and that moving it into `website/` is a later, separately agreed task after hosting paths are understood.
- **W2 [MODULE]** Supply a list of live critical pages, form destinations and expected conversions, plus any required SEO/analytics/search-console checks.
- **W3 [MODULE]** Confirm owners for Web3Forms/hCaptcha, Calendly and analytics. Verify existing configuration; no replacement is implied by CRM work.
- **W4 [LIVE]** Approve before/after regression evidence: routes, static HTML, metadata, sitemap, redirects, contact flows and responsive appearance.
- **W5 [LIVE]** Agree migration/rollback window and who updates host base directories/build paths if separation affects auto-deployment.

Owner answer: Unanswered.

## X — eXecution environments and secure configuration

Trace: task Parts 1–2, 12–15.

- **X1 [MODULE]** Approve separate local/test/production configuration and production data access policy; development/test must use synthetic data.
- **X2 [MODULE]** Identify required nonsecret variable names and who configures server-only database/storage/email/payment credentials. Publishable keys still require tested RLS; privileged secrets must never enter browser bundles.
- **X3 [LIVE]** Identify CI/deployment project owners, preview-access restrictions, HTTPS/TLS, sensitive-route no-indexing and log redaction requirements.
- **X4 [LIVE]** Define secret rotation, expired credentials, deployment rollback and who may run production migrations.
- **X5 [LIVE]** Verify `.env.example` templates can be tracked while real secrets remain ignored. Current `.gitignore` ignores `.env.example`; correct this only as part of the agreed environment setup task.

Owner answer: Unanswered.

## Y — Your ongoing operations and support

Trace: task Parts 11–15.

- **Y1 [MODULE]** Who owns task-template/deadline changes, employee onboarding/offboarding, billing reconciliation and document validation exceptions?
- **Y2 [LIVE]** Name the technical operator, incident responder, backup operator and customer-support contact; agree hours and escalation channel.
- **Y3 [LIVE]** Approve monitoring for availability, job/email/scan/webhook failures, security events and approaching quotas; state alert recipients without placing private contact details in public source.
- **Y4 [LIVE]** Agree patching cadence, dependency support policy, periodic access review, training/handover needs and maintenance budget.
- **Y5 [LIVE]** Define operational runbooks for provider outage, paused service, failed recurring jobs, import rollback and account compromise.

Owner answer: Unanswered.

## Z — Zero ambiguity: approval and launch gates

Trace: task Parts 13–16 and owner's latest instruction.

- **Z1 [START]** Explicitly approve the next scoped implementation phase after reviewing these documents. Name the tasks permitted; no blanket authorization is assumed.
- **Z2 [MODULE]** For each decision, record item ID, selected option, reason, approver and date. Update `task.md` before implementing the changed requirement.
- **Z3 [MODULE]** Before coding a module, confirm its requirements, data/security boundaries, dependencies and acceptance criteria. Ask only for decisions that block that authorized module.
- **Z4 [LIVE]** Authorize pushes, production migrations and deployment explicitly. Live financial actions and destructive operations require their own clear authorization.
- **Z5 [LIVE]** Owner signs off scope, tenant isolation, financial tests where applicable, scan/storage controls, email delivery, backup restore, monitoring, policies, support and rollback evidence.
- **Z6 [ONGOING]** After every work session, and by the end of the working day, record actual changes, test evidence, blockers, owner decisions and the next agreed step in `IMPLEMENTATION_PROGRESS.md`. Do not mark partial features production-ready.

Owner answer: Unanswered.

## Proposed approval record

Copy this for each accepted choice; leave blank until the owner decides.

| Requirement ID | Decision / allowed scope | Owner / approver | Date | Dependencies / evidence |
| --- | --- | --- | --- | --- |
| E1 | Unanswered: CRM framework | — | — | `ideas.md` comparison |
| E2 / W1 | Unanswered: app separation | — | — | `docs/ARCHITECTURE_AUDIT.md` |
| B1 / B2 | Unanswered: pilot scope | — | — | Top three workflows |
| V1 | Unanswered: production budget | — | — | Cost register |
| Z1 | Unanswered: next implementation phase | — | — | Agreed task IDs |
