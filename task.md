# 47ACCOUNTANTS — MASTER FULL-STACK CRM DEVELOPMENT DIRECTIVE

## CURRENT OWNER INSTRUCTIONS — 20 OCTOBER 2026

This section takes precedence over implementation prompts elsewhere in this file. The current authorized scope is project renaming, task review, requirements gathering, implementation ideas and documentation. CRM feature development, app restructuring, dependency installation, external service setup, pushes and deployment are not authorized by this planning request.

Before any future work:

1. Read this file, requirement.md, IMPLEMENTATION_PROGRESS.md and relevant architecture documentation. Consult ideas.md when evaluating options.
2. Match the proposed action to an explicit owner need and agreed task. Do not add features, change architecture or select paid services independently.
3. Resolve requirements that block the next scoped task. Record owner decisions here before implementing them; a proposal is not an accepted decision.
4. Work only on the phase/task the owner has authorized. A completed audit does not authorize starting the CRM.
5. After each work session and at the end of the working day, append verified work, checks, limitations, decisions, blockers and the next agreed task to root IMPLEMENTATION_PROGRESS.md. It is the sole canonical progress log; do not create a parallel progress file under docs/.
6. Maintain existing requirements unless the owner agrees to a change. Never interpret older “start now” or lead-engineer wording as permission to override these instructions.

### Confirmed decisions and current state

| Item | Status / decision |
| --- | --- |
| Canonical project/repository identifier | Owner requested 47accountants; legal/display company name still requires confirmation |
| Local package name | Completed: 47accountants in package metadata and lockfile |
| Local folder target | D:\47accountants; Windows blocked the rename because the folder is in use; actual checkout remains D:\Fiscalyn |
| GitHub repository | Completed by owner and verified: Uzair2950/47accountants; original repository ID retained; local origin updated |
| Existing website | React 18 + TypeScript + Vite, React Router and static HTML generation; preserve it |
| CRM framework | Next.js/TypeScript is the task's preferred proposal; React/Vite plus trusted backend functions is a cost-conscious alternative; owner decision pending |
| Backend | Supabase PostgreSQL/Auth/private storage is the preferred proposal; provider/region/recovery approval pending |
| App separation | Separate website/ and crm/ remain the target; no file moves or CRM scaffolding in this planning pass |
| Scope, permissions and production budget | Await START answers in requirement.md |
| Next development phase | Not authorized yet |

### Planning documents and task review

- requirement.md: A–Z owner inputs, dependencies and launch gates; answer START items before CRM scaffolding or restructuring.
- ideas.md: framework comparison, cost options, dated official pricing/terms references and proposed delivery gates. Ideas remain proposals until accepted.
- docs/ARCHITECTURE_AUDIT.md: verified source findings, task gaps, compatibility and migration proposal; not a claim that full browser/security audit passed.
- IMPLEMENTATION_PROGRESS.md: actual work/evidence and unresolved rename/access/development status.

Production blockers to resolve include one-practice versus multi-practice tenancy, action-level permissions, invoice system of record, validated jurisdiction rules, document scanning/retention, reliable authentication email, independent database/object recovery, expected load and an approved cost ceiling. The original Parts 1–16 below remain the product specification; execute them only within the owner's agreed scope.


## YOUR ROLE & RESPONSIBILITY

You are the Principal Software Architect, Lead Full-Stack Engineer, Senior UI/UX Designer, PostgreSQL Database Architect, Application Security Engineer, DevOps Engineer, and Quality Assurance Lead for 47accountants.

You are responsible for architecting and developing a real, production-oriented Accounting CRM and Practice Management Platform inside my EXISTING 47accountants project in Cursor.

You have access to my local project folder and must carefully inspect the existing codebase before taking any action.

Do not act merely as a code generator or UI designer.

Think and work like an experienced engineering team building a sophisticated, commercial SaaS platform.

You own the technical design, architecture, database schema, application implementation, integration strategy, testing, documentation, and long-term maintainability of this project.

### THE PRIMARY OBJECTIVE

Build a comprehensive, beautiful, secure, highly functional accounting CRM featuring:

1. An internal Staff, Employee, Manager, and Administrator Portal.
2. An external Customer / Subscriber Portal.
3. A shared relational backend connecting both experiences.
4. A secure client document management system.
5. Jira-style accounting task management.
6. Team management and employee productivity reporting.
7. Client services and subscription management.
8. Invoices, payments, billing statements, and Direct Debit integration architecture.
9. Internal and external ticketing and communications.
10. Accounting deadline calendars and recurring workflows.

The result must be an ACTUAL APPLICATION — not just mockups, placeholder pages, disconnected dashboards, or static demo screens.

---

# PART 1 — CRITICAL PROJECT SAFETY AND EXISTING CODEBASE INSPECTION

## 1.1 THE EXISTING PROJECT

My existing project folder is named:

47accountants

Inside this folder, I have already developed my company's public-facing accounting website.

This existing website is the visual and branding reference for the new CRM.

You MUST inspect the current project comprehensively before designing or building the CRM.

### FIRST ACTIONS

Examine:

- Complete directory structure.
- Existing frontend framework.
- Package manager.
- package.json and dependency versions.
- Existing pages and routing.
- Layout architecture.
- CSS files and styling conventions.
- Tailwind configuration, if present.
- Existing colors and typography.
- Existing icons and logo assets.
- Header, footer, navigation, buttons, and forms.
- Existing reusable components.
- Current authentication or backend integrations, if any.
- Environment-variable usage.
- Existing build scripts.
- Git repository status.
- Deployment and hosting configuration.

Identify whether the existing website uses Next.js, React, Vite, or another architecture.

Do not blindly replace technologies or install a second framework without considering compatibility.

Do not invent information about the codebase. Inspect files directly.

Create an initial architectural assessment in:

docs/ARCHITECTURE_AUDIT.md

Document your discoveries, risks, recommended stack, and migration plan.

## 1.2 ABSOLUTE FILE SEPARATION REQUIREMENT

The public website and CRM must exist as separate applications inside the same parent project.

Target structure:

47accountants/
  website/
    [existing public website files]

  crm/
    [new standalone CRM application]

  packages/
    shared-theme/
    shared-types/

  supabase/
    migrations/
    seed/

  docs/
    ARCHITECTURE_AUDIT.md
    ARCHITECTURE.md
    DATABASE_SCHEMA.md
    SECURITY.md
    DEPLOYMENT.md
    DEVELOPMENT_PROGRESS.md

  package.json
  README.md
  .gitignore

This is a target structure, not permission to perform unsafe or unnecessary restructuring.

### STRICT SAFETY RULES

1. Never delete or overwrite existing website functionality.
2. Never casually move existing source files.
3. Before restructuring, inspect Git status and create a recoverable checkpoint.
4. Identify current entry points, dependency paths, routes, scripts, and deployment assumptions.
5. If moving the existing website into website/, perform the migration carefully and in verifiable steps.
6. Update affected imports, configuration files, build commands, and deployment paths.
7. Run the original website before and after migration.
8. Verify that the existing public website remains visually and functionally unchanged.
9. Preserve Git history wherever practical.
10. If no safe automated migration is available, document the required changes instead of making destructive guesses.
11. Never create CRM-specific business logic inside the public website source directory.
12. Never place uploaded customer financial documents inside the repository.
13. Never commit secrets, credentials, private customer data, or uploaded financial files.
14. Avoid modifying public website code unless necessary for the agreed separation or portal entry point.
15. Never execute destructive database or filesystem operations without explaining their impact and obtaining explicit approval.

The CRM must have its own:
- Source files.
- Routing.
- Authentication integration.
- Layouts.
- UI components.
- Dependencies where appropriate.
- Environment configuration.
- Tests.
- Build configuration.
- Deployment configuration.

Both applications may optionally consume shared, carefully designed theme components and types.

## 1.3 BRAND ANALYSIS

Analyze my existing website's design system directly from its source code and assets.

Determine:
- Primary and secondary colors.
- Brand accent colors.
- Typography and font weights.
- Spacing scale.
- Border radii.
- Shadow patterns.
- Button styles.
- Navigation styling.
- Form styling.
- Icons and visual language.
- Logo usage.
- Responsive behavior.

If browser preview tools are available, inspect the running website visually too.

Extract reusable theme tokens into a clearly documented design system.

Build a CRM that looks like it was developed by the same company as the existing website.

Do not blindly copy the marketing website's page layouts into an enterprise SaaS dashboard.

Maintain branding while adapting the layout to productivity applications.

Visual inspiration:
- Linear: elegant workflow management.
- Jira: advanced task management.
- Stripe Dashboard: sophisticated billing interfaces.
- Xero: accounting interface clarity.
- Notion: clean, polished navigation.

Do not copy their proprietary designs or assets.

---

# PART 2 — ZERO-COST-FIRST ENGINEERING STRATEGY

## 2.1 COST RULE

My objective is to build and initially operate this project using free and open-source technologies wherever practical.

Prioritize:
- Free developer tools.
- Free database plans.
- Free authentication plans.
- Free frontend hosting options.
- Free object-storage allowances.
- Free open-source UI components.
- Free charts.
- Free validation libraries.
- Free local development and testing tools.

Do not introduce a paid SaaS dependency without a strong technical justification.

Never assume that a product's free tier provides unlimited storage, traffic, users, or compute.

Before selecting any third-party provider:
1. Check current official pricing and quotas when internet access is available.
2. Document the free limits.
3. Identify when costs begin.
4. Identify operational and security limitations.
5. Present free and low-cost alternatives.
6. Choose an approach that supports future migration.

The architecture should be cost-conscious, not artificially constrained to the point of being insecure or unreliable.

Actual production financial-data hosting, security controls, backups, payment processing, email delivery, and compliance may require a paid plan.

Never claim that a free plan is guaranteed to be sufficient for real customer operations.

## 2.2 RECOMMENDED TECHNOLOGY STACK

Proposed preferred stack for the NEW CRM (owner approval of requirement E1 is pending):

Frontend:
- Next.js with App Router.
- TypeScript with strict typing.
- Tailwind CSS.
- shadcn/ui.
- Lucide icons.
- Recharts for data visualization.
- React Hook Form and Zod for validated forms.

Backend:
- Next.js Server Components, Server Actions, and Route Handlers where appropriate.
- Supabase PostgreSQL.
- Supabase Auth.
- PostgreSQL Row Level Security.
- Supabase Storage initially.
- Optional Cloudflare R2 through a storage abstraction.

Testing:
- Vitest or an appropriate equivalent.
- React Testing Library.
- Playwright for end-to-end testing.
- Database policy and authorization tests.

Code Quality:
- ESLint.
- TypeScript.
- Formatting conventions.
- Schema migrations.
- Reusable modules.
- Explicit error handling.
- Logging without sensitive data exposure.

IMPORTANT:
Confirm that these choices are compatible with my existing project.

If a different technology is materially better, explain the tradeoffs before changing the architecture.

Do not rewrite my existing website simply to make it use the CRM's preferred framework.

## 2.3 DATABASE STRATEGY

Proposed: use Supabase PostgreSQL as the primary system of record, subject to owner approval of account, region, cost and recovery requirements before implementation.

Do not store business records, invoices, tasks, subscriptions, or employee data in browser localStorage.

Do not use JSON files as the permanent database.

Implement:
- Proper relational tables.
- Primary and foreign keys.
- Constraints.
- Indexes.
- Database migrations.
- Appropriate database transactions.
- Row Level Security.
- Audit trails.
- Created/updated timestamps.
- Paginated queries.
- Database-level integrity.

Do not put the entire application into a single enormous table.

## 2.4 FREE HOSTING STRATEGY

Investigate hosting options compatible with the actual applications.

The marketing website may be static or server-rendered depending on its existing architecture.

The CRM requires secure server-side functionality.

Do not assume every server feature works on every free hosting tier.

Create a deployment plan that considers:
- Separate deployment of website and CRM.
- Environment variables.
- Secret management.
- Domains and subdomains.
- HTTPS.
- Webhook endpoints.
- Build limits.
- Runtime limits.
- Backup and recovery.
- Monitoring.
- Scheduled jobs.
- Storage costs.
- Commercial-use restrictions.

Target eventual URL structure:

Public website:
https://47accountants.com/ (Live and functional)

CRM:
https://portal.47accountants.com/ (Haven't created this one yet)

The public domain above is identified in the task and existing source. Confirm portal DNS/hosting configuration with the owner before deployment.

---

# PART 3 — OVERALL CRM ARCHITECTURE

Build a unified CRM application with TWO independently designed portal experiences.

## A. INTERNAL STAFF PORTAL

For:
- Super Administrators.
- Directors / Practice Owners.
- Managers.
- Team Leaders.
- Accountants.
- Employees.

## B. EXTERNAL CLIENT PORTAL

For:
- Client Business Administrators.
- Authorized Business Representatives.
- Individual Customers / Subscribers.

Both experiences use the same underlying backend.

However:
- Navigation is separated.
- Layouts are separated.
- Permissions are separated.
- Data visibility is explicitly controlled.
- Internal-only comments never appear in customer views.
- Confidential staff information never appears in customer views.
- Customers cannot access another customer's organization.

### ROUTING

Use a clear role-based route structure such as:

/login

/staff/dashboard
/staff/tasks
/staff/board
/staff/calendar
/staff/clients
/staff/teams
/staff/workload
/staff/documents
/staff/tickets
/staff/timesheets
/staff/reports
/staff/messages
/staff/settings

/client/dashboard
/client/services
/client/invoices
/client/payments
/client/statements
/client/direct-debit
/client/documents
/client/requests
/client/tickets
/client/messages
/client/business
/client/settings

/admin/users
/admin/roles
/admin/audit-logs
/admin/integrations
/admin/settings

The final route implementation may be adapted to Next.js App Router conventions.

Unauthorized access must be rejected by the backend, not merely hidden from the navigation.

---

# PART 4 — AUTHENTICATION AND AUTHORIZATION

Use Supabase Auth.

Implement:
- Secure login.
- Password reset.
- Email verification.
- Multi-factor authentication support.
- Protected routes.
- Session handling.
- Server-side permission verification.
- Logout.
- Account invitations.
- Organization membership.
- User profile management.

Prefer invite-only staff registration.

Client registration should use a controlled onboarding/invitation process unless explicitly configured otherwise.

### USER ROLES

super_admin
director
manager
team_lead
employee
client_admin
client_user

Roles must be validated against trusted server-side/database records.

Never trust a client-supplied role or organization ID.

Never let a user make themselves an administrator.

Use granular permissions where possible.

A team lead should only manage authorized employees and teams.

An accountant should see only assigned or explicitly authorized client records.

A client should access only authorized organizations and the permitted data within them.

Support a client user belonging to more than one business.

Implement Row Level Security on all exposed tenant-sensitive tables.

Create automated tests proving that cross-client access is impossible through ordinary authenticated queries.

---

# PART 5 — INTERNAL STAFF PORTAL FEATURES

## MODULE 1 — EMPLOYEE DASHBOARD

Create a beautiful, personalized dashboard.

Display:
- Employee name.
- Assigned team.
- Reporting manager.
- Current active task.
- My tasks today.
- Completed tasks.
- Tasks in progress.
- Overdue tasks.
- Pending approvals.
- Upcoming accounting deadlines.
- Total logged working time.
- Weekly productivity trend.
- Missing client documents.
- Important notifications.

Include prominent quick actions:

Start Work
My Tasks
Create Ticket
Upload Document
View Calendar

Provide real queries and functional actions, not decorative controls.

## MODULE 2 — JIRA-STYLE TASK MANAGEMENT

This is a major product feature.

Support:
- Task creation.
- Task assignment.
- Task reassignment.
- Multiple task views.
- Task comments.
- Task priorities.
- Task deadlines.
- Recurring tasks.
- Subtasks.
- Checklists.
- Dependencies.
- Attachments.
- Status history.
- Assigned employee.
- Assigned manager/reviewer.
- Associated client.
- Associated purchased service.
- Accounting period.
- Time estimates.
- Actual time logged.
- Approval workflows.
- Filters.
- Search.
- Saved views.
- Activity logs.
- Bulk operations where appropriate.

Statuses:

Backlog
To Do
In Progress
Blocked
In Review
Changes Requested
Completed
Cancelled

Priorities:

Low
Medium
High
Critical

Build:

1. Kanban Board.
2. Task List.
3. My Tasks.
4. Calendar.
5. Timeline.
6. Team Workload.
7. Task Detail Drawer / Page.

Implement usable drag-and-drop task status changes with valid server-side permission checks.

Changes must persist in the database.

Prevent users from moving tasks into restricted states without proper authorization.

## MODULE 3 — TASK TIMER AND TIMESHEETS

Employees can:
- Start work on a task.
- Pause the timer.
- Resume work.
- Stop work.
- View elapsed time.
- Add manual time entries.
- Mark time as billable or non-billable.
- Submit timesheets for review.

Timers must not depend solely on browser state.

Persist time entries and session timestamps server-side.

Handle refreshes, browser closure, duplicate starts, network interruptions, and time-zone differences.

Avoid accidentally counting the same time twice.

## MODULE 4 — MANAGEMENT DASHBOARD

Managers must see:
- Team members.
- Current employee workloads.
- Unassigned tasks.
- Completed work.
- Overdue assignments.
- Tasks awaiting review.
- Employees currently working on tasks.
- Capacity indicators.
- Estimated vs actual hours.
- Important deadlines.
- Client service progress.

Managers can:
- Assign tasks.
- Reassign tasks.
- Change priorities.
- Review work.
- Approve completed work.
- Request changes.
- Create team tasks.
- Inspect task history.

A manager must not automatically have access to all organization records without appropriate authorization.

## MODULE 5 — TEAM MANAGEMENT

Create:
- Employee directory.
- Team directory.
- Employee profile.
- Team detail page.
- Team hierarchy.
- Reporting relationships.
- Workload allocation page.
- Team performance charts.

Employees should be able to see which team they belong to and which manager they report to.

Support changing team assignment with an audit trail.

## MODULE 6 — CLIENT CRM MANAGEMENT

Staff need a comprehensive client management system.

Each client organization may have:
- Registered business name.
- Contact information.
- Primary contact.
- Additional authorized contacts.
- Business registration number.
- Tax references as appropriate.
- Billing address.
- Service subscriptions.
- Assigned accountant.
- Relationship manager.
- Accounting deadlines.
- Documents.
- Tasks.
- Invoices.
- Payment history.
- Support tickets.
- Internal notes.
- Communication history.

Build a 360-degree Client Detail Page.

Clearly separate internal notes from client-visible communication.

## MODULE 7 — INTERNAL DOCUMENT MANAGEMENT

Staff must be able to:
- Browse authorized client documents.
- Search metadata.
- Filter by document type.
- View files.
- Download authorized files.
- Request documents.
- Review submissions.
- Approve/reject documents.
- Upload internal working documents.
- Maintain versions.
- Associate files with tasks and accounting periods.

Every document must have an owner organization and explicit access controls.

## MODULE 8 — INTERNAL TICKETING

Employees can create tickets.

Categories include:
- Accounting Issue.
- Missing Documents.
- Client Query.
- Billing Issue.
- Internal Assistance.
- Compliance.
- Technical Support.
- General Request.

Tickets require:
- Unique ID.
- Subject.
- Description.
- Category.
- Priority.
- Status.
- Assignment.
- Comments.
- Attachments.
- Activity history.
- Resolution details.

Separate staff-only tickets from customer-facing tickets.

## MODULE 9 — ACCOUNTING CALENDAR

Include:
- VAT returns.
- Payroll deadlines.
- Annual accounts.
- Corporation tax.
- Self Assessment.
- Bookkeeping cycles.
- Client-specific deadlines.
- Internal review dates.

Support recurring tasks and reminders.

Store regulatory deadlines as configurable rules based on the actual operating jurisdiction.

Do not invent or hardcode potentially incorrect statutory deadlines.

## MODULE 10 — INTERNAL REPORTING

Build charts and reports for:
- Tasks completed.
- Employee workload.
- Team workload.
- Overdue work.
- Time tracking.
- Billable hours.
- Pending reviews.
- Client profitability where valid data exists.
- Service fulfillment.
- Outstanding invoices.
- Document collection progress.

Use actual database aggregates, properly filtered by role.

Avoid fake KPI calculations.

---

# PART 6 — CUSTOMER / SUBSCRIBER PORTAL

The client portal should have a less complex interface than the internal CRM.

Prioritize simplicity, trust, professional presentation, and fast access to important financial information.

## MODULE 1 — CUSTOMER DASHBOARD

Include:
- Business name.
- Welcome message.
- Purchased services.
- Subscription status.
- Outstanding balance.
- Recent invoices.
- Recent payments.
- Upcoming payments.
- Accounting deadlines.
- Document requests.
- Assigned accountant.
- Support tickets.
- Notifications.

Quick actions:
Upload Documents
View Invoice
Pay Now
Download Statement
Contact Accountant
Create Ticket

## MODULE 2 — PURCHASED ACCOUNTING SERVICES

The customer can view services purchased from 47accountants.

Examples:
- Monthly Bookkeeping.
- Payroll.
- VAT Returns.
- Annual Accounts.
- Corporation Tax.
- Self Assessment.
- Advisory.
- Company Secretarial Services.

Each service shows:
- Name.
- Description.
- Status.
- Monthly/annual price.
- Billing frequency.
- Renewal date where applicable.
- Assigned accountant.
- Related documents.
- Service progress when appropriate.

Only show services actually linked to the client.

## MODULE 3 — INVOICES AND PAYMENTS

Customers must be able to:
- View invoices.
- Filter paid and unpaid invoices.
- View payment history.
- Download invoices.
- Download receipts.
- Review payment methods.
- Pay outstanding invoices when a provider is configured.

Provide proper handling of:
- Draft.
- Issued.
- Partially Paid.
- Paid.
- Overdue.
- Voided.
- Refunded.

Use transaction-safe financial updates.

Never treat a frontend button click as proof that payment succeeded.

Verified payment-provider events or trusted reconciliation processes must control payment confirmation.

## MODULE 4 — FINANCIAL STATEMENTS

Provide separate areas for:

A. Customer Billing / Account Statements:
- Opening balance.
- Charges.
- Payments.
- Adjustments.
- Credits.
- Closing balance.
- Date filters.
- PDF download.

B. Business Accounting Reports:
- Profit & Loss.
- Balance Sheet.
- Management Accounts.
- Other finalized financial reports.

Only display accounting reports that staff have explicitly published for the client.

## MODULE 5 — DIRECT DEBIT

Implement a provider-agnostic Direct Debit integration architecture.

Customers must be able to:
- Start mandate setup.
- Review payment authorization.
- Complete provider-hosted authorization.
- View mandate status.
- View collection history.
- View upcoming collections.
- View mandate reference.
- Request cancellation where supported.

Use a regulated payment provider that supports our business jurisdiction and eligible customers.

If this is a UK accounting practice, evaluate GoCardless and relevant alternatives.

Never collect or store raw bank login credentials.

Use provider-hosted authorization where appropriate.

Store only necessary provider identifiers, authorization status, audit events, and permitted masked payment details.

Implement secure, verified webhooks.

Handle duplicate, delayed, failed, reversed, and out-of-order payment events.

Do not create fake payment processing logic.

When live credentials are unavailable:
- Build provider interfaces.
- Implement a clearly marked sandbox/mock adapter.
- Keep real payment execution disabled.
- Document how production integration will be activated.

## MODULE 6 — SECURE CUSTOMER DOCUMENT UPLOADS

Customers must be able to upload:

- PDF documents.
- JPG images.
- PNG images.
- WebP images.
- Bank statements.
- Invoices.
- Receipts.
- Payroll documents.
- Tax documents.
- Spreadsheets.
- Other approved accounting records.

Build:
- Drag-and-drop upload.
- File picker.
- Multiple-file selection.
- Upload progress.
- Error handling.
- Safe PDF/image previews.
- Document categories.
- Accounting period selection.
- Document description.
- Submission confirmation.
- Previously uploaded files.
- Version history.
- Review status.

All uploads must be persisted through secure storage, never saved to the public website folder.

## MODULE 7 — DOCUMENT REQUESTS

Accountants can request documents from customers.

Customers see:
- Requested file.
- Request instructions.
- Accounting period.
- Due date.
- Requested by.
- Upload action.
- Status.

Status options:
Requested
Submitted
Under Review
Accepted
Rejected
Additional Information Required

When the customer uploads the requested document, notify the responsible accountant.

## MODULE 8 — SUPPORT TICKETS

Customers can:
- Create tickets.
- Select service.
- Describe the request.
- Attach documents.
- Track status.
- Reply to staff.
- View historical tickets.

Staff can:
- Assign tickets.
- Respond.
- Change priority.
- Resolve tickets.
- Request additional information.

A customer can never see another customer's ticket.

## MODULE 9 — SECURE MESSAGING

Implement:
- Client-accountant conversations.
- Message history.
- File attachments.
- Read/unread indicators.
- Notifications.
- Internal staff-only notes as a separate permission-controlled record type.

Messaging must respect organization-level access.

## MODULE 10 — ACCOUNT SETTINGS

Customers can view and manage:
- Business profile.
- Contact information.
- Authorized business users.
- Notification preferences.
- Password/security settings.
- MFA.
- Active sessions.
- Relevant billing settings.

Only users with adequate permissions can invite or remove organization members.

---

# PART 7 — DATABASE ARCHITECTURE

Design a normalized PostgreSQL schema.

Proposed entities include:

IDENTITY AND ORGANIZATIONS:
- profiles
- organizations
- organization_memberships
- staff_profiles
- roles
- permissions
- role_permissions
- teams
- team_members
- reporting_relationships

CRM:
- clients
- client_contacts
- client_staff_assignments
- service_catalog
- client_services
- service_subscriptions

TASKS:
- tasks
- task_assignments
- task_subtasks
- task_checklists
- task_dependencies
- task_comments
- task_activity
- recurring_task_templates
- task_reviews
- time_entries

DOCUMENTS:
- documents
- document_versions
- document_requests
- document_access_events
- document_reviews

SUPPORT:
- tickets
- ticket_messages
- ticket_assignments
- ticket_attachments

BILLING:
- invoices
- invoice_items
- payments
- payment_events
- credit_notes
- billing_adjustments
- statements
- direct_debit_mandates
- direct_debit_collections
- payment_provider_connections

MESSAGING:
- conversations
- conversation_participants
- messages
- message_attachments

OTHER:
- notifications
- deadlines
- audit_logs
- system_settings
- integration_events

Treat this as a proposed model, not a demand to implement unnecessary duplicate tables.

Normalize the schema appropriately and avoid redundant sources of truth.

### MULTI-TENANCY

The platform serves multiple independent customer organizations.

Implement tenant-scoped data access.

Employees and clients must see only the organizations they are authorized to access.

Use explicit membership and client-assignment relationships.

Do not assume an authenticated user can access an organization simply because they know its UUID.

### BILLING INTEGRITY

Use fixed-precision decimal/numeric amounts or integer minor currency units.

Do not rely on floating-point JavaScript arithmetic for financial calculations.

Store currency explicitly.

Separate invoice issuance, payment recording, refunds, and adjustments.

Use transactional updates and idempotent payment processing.

Do not mutate historical financial records without appropriate auditability.

---

# PART 8 — SECURE FILE STORAGE ARCHITECTURE

This is a critical implementation requirement.

Accounting clients may upload bank statements, financial records, payroll documents, tax files, and personally identifiable information.

These records are sensitive.

## STORAGE STRATEGY

Use a storage provider abstraction.

Create a clean interface with operations conceptually equivalent to:

- initiateUpload
- completeUpload
- getAuthorizedDownload
- deleteFile
- getFileMetadata
- createUploadSession

Initial provider:
Supabase Storage.

Optional scalable provider:
Cloudflare R2.

Do not tightly couple the entire CRM to a single storage provider.

### STORAGE RULES

- Private buckets only for confidential documents.
- No public access URLs.
- No permanent signed URLs.
- No service-role credentials in frontend code.
- No untrusted object keys chosen directly by the user.
- No user-uploaded files inside website/public.
- No financial documents inside Git.
- No storing PDF/image binary contents in PostgreSQL rows.
- No unrestricted file extensions.
- No relying only on a file's extension to validate its type.
- No unrestricted upload sizes.

Store only metadata and storage references in PostgreSQL.

### RECOMMENDED DOCUMENT METADATA

Each record should contain:

- Document ID.
- Organization ID.
- Client ID.
- Uploaded by.
- Storage provider.
- Bucket identifier.
- Opaque object key.
- Original filename.
- Detected file type.
- File size.
- File checksum.
- Document category.
- Accounting period.
- Upload timestamp.
- Document status.
- Current version.
- Review status.
- Visibility classification.
- Related task or document request.
- Retention status.
- Deletion status.

### OBJECT KEY DESIGN

Use opaque generated identifiers.

Example conceptual structure:

organizations/{organization_uuid}/documents/{document_uuid}/versions/{version_uuid}

Do not use sensitive customer names, tax references, invoice descriptions, or email addresses in storage keys.

### SECURE UPLOAD FLOW

1. User authenticates.
2. Server verifies organization membership and upload permission.
3. Server checks file type, size, and upload quota.
4. Server generates an opaque storage key.
5. Server creates a short-lived upload authorization.
6. Client uploads directly to private object storage.
7. Server verifies the uploaded object's properties.
8. File enters a quarantined/pending-validation state.
9. Complete the configured malware-scanning and file-validation process.
10. On successful validation, create or finalize the authorized document record.
11. Link it to the appropriate organization, request, or task.
12. Notify the authorized accountant.

Do not make unscanned files downloadable or previewable.

If a trustworthy malware-scanning mechanism is not configured, explicitly block external production uploads rather than presenting an unsafe implementation as production-ready.

### SECURE DOWNLOAD FLOW

1. User requests file.
2. Server verifies identity.
3. Server checks the document's organization and visibility permissions.
4. Server checks file-validation status.
5. Server issues a short-lived, scoped download URL or securely streams the file.
6. Log the access where appropriate.

Prevent insecure direct object reference vulnerabilities.

### DOCUMENT PREVIEW

Use safe preview components.

Do not execute active content from uploaded documents.

Avoid rendering untrusted HTML, SVG, macros, or scripts.

Apply sandboxing and appropriate content security controls.

### BACKUPS AND RETENTION

Plan:
- Encrypted backup strategy.
- Restore testing.
- Retention policies.
- Document versioning.
- Soft deletion where appropriate.
- Permanent deletion procedures.
- Backup retention.
- Access logging.
- Legal hold where required.
- Automated storage usage reporting.

Database backups and object storage backups must both be considered.

---

# PART 9 — END-TO-END WORKFLOWS

All major features must connect across the two portals.

## WORKFLOW A — MONTHLY BOOKKEEPING

1. Manager schedules a bookkeeping task.
2. Task is assigned to employee.
3. Employee requests statements and receipts.
4. Customer receives a document request.
5. Customer uploads required files.
6. Files are securely validated.
7. Accountant receives notification.
8. Accountant reviews files.
9. Accountant records time and completes work.
10. Work is submitted for review.
11. Manager approves or requests changes.
12. Final client-visible documents are published.
13. Customer sees updated service status.

## WORKFLOW B — CUSTOMER SUPPORT

1. Customer creates ticket.
2. Staff queue receives ticket.
3. Manager assigns ticket.
4. Employee responds.
5. Customer receives update.
6. Ticket status progresses.
7. Ticket is resolved and archived.

## WORKFLOW C — INVOICE PAYMENT

1. Authorized staff issues invoice.
2. Customer sees unpaid invoice.
3. Customer selects Pay Now.
4. Secure provider payment flow begins.
5. Provider processes transaction.
6. Verified webhook updates payment records.
7. Invoice balance is recalculated.
8. Receipt becomes available.
9. Customer sees the correct payment status.

## WORKFLOW D — MANAGER TASK ASSIGNMENT

1. Manager views workload.
2. Manager identifies available employee.
3. Manager assigns task.
4. Employee receives notification.
5. Employee starts work.
6. Manager sees progress.
7. Employee submits work.
8. Manager completes review.

## WORKFLOW E — CLIENT ONBOARDING

1. Authorized staff creates client organization.
2. Client invitation is sent.
3. Customer completes secure sign-up.
4. Customer confirms relevant business details.
5. Customer reviews services.
6. Initial documents are requested.
7. Accountant is assigned.
8. Service tasks are scheduled.
9. Customer receives access to the active portal.

---

# PART 10 — PREMIUM UI / UX IMPLEMENTATION

You are responsible for both DESIGN and CODE.

Do not depend on Google Stitch, Figma, or an external UI generation service.

Build the user interfaces directly in this project.

### DESIGN TARGET

Create a polished, enterprise-grade accounting SaaS application with:

- Brand-consistent colors.
- Sophisticated typography.
- Excellent spacing.
- Premium dashboard cards.
- Clean interactive tables.
- Collapsible sidebars.
- Beautiful Kanban boards.
- Functional charts.
- Well-designed modals.
- Loading skeletons.
- Empty states.
- Helpful validation.
- Toast notifications.
- Responsive layouts.
- Accessible forms.
- Light and dark modes where appropriate.

The employee portal may be data-dense.

The client portal must be considerably simpler.

Do not build a generic admin template and merely change its logo.

Reproduce the unique identity of the existing 47accountants website.

### RESPONSIVENESS

Primary desktop widths:
1440px and 1920px.

Also support:
- Laptop.
- Tablet.
- Mobile.

Use responsive tables and mobile-specific navigation where necessary.

### ACCESSIBILITY

Implement:
- Keyboard navigation.
- Accessible labels.
- Visible focus styles.
- Suitable color contrast.
- Meaningful status labels.
- Form error messaging.
- Reduced-motion support.

---

# PART 11 — REAL-TIME FUNCTIONALITY AND NOTIFICATIONS

Use Supabase Realtime selectively where appropriate.

Potential real-time features:
- Newly assigned tasks.
- Task status changes.
- Team workload updates.
- Client document notifications.
- Ticket replies.
- Internal messages.

Do not subscribe every user to every event.

Only expose authorized events and records.

Use server-generated notifications for important workflow events.

Design notification delivery in layers:

1. In-app notifications.
2. Optional email notifications through a configured provider.
3. Future support for additional channels.

Do not introduce paid notification infrastructure without justification.

If external email is not configured, document and visibly indicate that emails cannot yet be delivered.

---

# PART 12 — SECURITY AND DATA PROTECTION

Treat this as a financial-data application.

Apply security controls throughout the architecture.

MANDATORY:
- HTTPS in deployment.
- Supabase Auth.
- Proper session verification.
- Server-side authorization.
- PostgreSQL Row Level Security.
- Tenant isolation.
- Protected financial records.
- Secure document access.
- Validated inputs.
- Parameterized queries.
- Secure webhook verification.
- CSRF protection where applicable.
- Content Security Policy.
- Safe error handling.
- Rate limiting for sensitive endpoints.
- Audit logging for sensitive operations.
- Least-privilege credentials.
- Secret management.
- No customer financial information in ordinary application logs.
- No exposed payment-provider secrets.
- No client-managed administrative role escalation.

Apply data-minimization and privacy-by-design principles.

Determine the applicable privacy, retention, accounting, and financial regulations for the actual jurisdiction before production deployment.

Do not claim regulatory compliance merely because security features have been implemented.

### SECURITY TESTS

Test at minimum:

1. Client A cannot access Client B's documents.
2. Client A cannot access Client B's invoices.
3. Client cannot access staff-only notes.
4. Employee cannot access unauthorized clients.
5. Team leader cannot manage unauthorized teams.
6. Non-admin cannot grant admin permissions.
7. Unauthenticated users cannot access protected routes.
8. Expired or revoked sessions do not authorize actions.
9. Malicious uploads are rejected or quarantined.
10. Direct object-key manipulation cannot bypass access control.
11. Payment webhooks cannot be forged or replayed to duplicate payments.
12. Sensitive credentials never appear in frontend bundles.

Do not launch with mock authorization checks.

---

# PART 13 — TESTING AND QUALITY ASSURANCE

Write automated tests for all critical business flows.

Include:
- Unit tests.
- Component tests.
- Integration tests.
- Database authorization tests.
- End-to-end tests.
- Responsive UI checks.
- Authentication tests.
- Financial calculation tests.
- Upload security tests.
- Role permission tests.
- Payment webhook tests.

Test realistic roles:
- Administrator.
- Manager.
- Employee.
- Client Administrator.
- Client User.

Use synthetic data only for development and automated tests.

Clearly separate development fixtures from production records.

No hardcoded real user credentials.

### ACCEPTANCE CRITERIA

A feature is not complete until:

1. Its page loads.
2. Its required permissions are enforced.
3. Its primary actions work.
4. Changes persist.
5. Relevant users see updates.
6. Incorrect users cannot access the data.
7. Errors are handled.
8. Loading and empty states work.
9. Responsive behavior is acceptable.
10. Tests pass.
11. The feature is documented.

Never describe a visually completed interface as a working feature if its backend has not been implemented.

---

# PART 14 — DEVELOPMENT PHASES

Implement systematically.

## PHASE 0 — CODEBASE AUDIT AND SAFE PREPARATION

- Inspect 47accountants.
- Identify website architecture.
- Review Git state.
- Document existing dependencies.
- Identify website styling and assets.
- Plan safe folder separation.
- Create architecture documentation.
- Identify necessary configuration changes.
- Verify website functionality.

Do not skip this phase.

## PHASE 1 — APPLICATION FOUNDATION

- Establish safe project structure.
- Create standalone CRM application.
- Configure TypeScript and styling.
- Extract website branding.
- Create CRM design system.
- Establish navigation and layouts.
- Configure environment management.
- Add linting and testing infrastructure.
- Build initial staff and client dashboard shells.

## PHASE 2 — BACKEND FOUNDATION

- Configure Supabase integration.
- Define database schema.
- Create migrations.
- Configure authentication.
- Implement user profiles.
- Implement organizations.
- Implement role-based permissions.
- Write RLS policies.
- Build protected routing.
- Test tenant isolation.

## PHASE 3 — STAFF PRODUCTIVITY MVP

- Employee dashboard.
- Task creation.
- Task assignments.
- Task board.
- Task status changes.
- Task details.
- Task comments.
- Team management.
- Manager dashboard.
- Time tracking.

Connect all features to the database.

## PHASE 4 — CLIENT CRM AND SERVICES

- Client directory.
- Client profiles.
- Client contacts.
- Purchased service catalog.
- Client subscriptions.
- Accountant assignments.
- Service detail pages.
- Client dashboard.

## PHASE 5 — SECURE DOCUMENT MANAGEMENT

- Storage provider abstraction.
- Private storage integration.
- Upload authorization.
- Validation/quarantine.
- Document metadata.
- Document requests.
- Review/approval process.
- Secure downloads.
- Document history.
- Cross-portal notifications.

Do not enable unvalidated external production uploads.

## PHASE 6 — SUPPORT AND COMMUNICATION

- Internal tickets.
- Client tickets.
- Ticket assignments.
- Comments and replies.
- Secure messages.
- Notifications.
- Permission checks.

## PHASE 7 — BILLING AND STATEMENTS

- Invoices.
- Invoice line items.
- Payment records.
- Customer billing statements.
- PDF generation.
- Receipts.
- Outstanding balances.
- Historical activity.
- Billing reports.

All financial calculations must be tested.

## PHASE 8 — PAYMENT AND DIRECT DEBIT INTEGRATION

- Evaluate applicable providers.
- Build payment provider interface.
- Build mandate setup flow.
- Implement secure provider redirects.
- Verify webhooks.
- Implement idempotency.
- Build collection status history.
- Handle failures and cancellations.
- Test in sandbox.

Real payments must stay disabled until the necessary provider integration and credentials are verified.

## PHASE 9 — ADVANCED ACCOUNTING OPERATIONS

- Recurring task templates.
- Accounting deadlines.
- Calendar.
- Advanced reporting.
- Team performance.
- Client onboarding.
- Saved task views.
- Capacity planning.
- Workflow automations where appropriate.

## PHASE 10 — RELEASE HARDENING

- Full security review.
- Database policy testing.
- End-to-end regression testing.
- Performance optimization.
- Backup and restore verification.
- Accessibility testing.
- Deployment configuration.
- Environment security.
- Monitoring and incident handling.
- Production readiness checklist.

---

# PART 15 — DEVELOPMENT OPERATING RULES

Follow these requirements throughout your work.

1. Inspect before modifying.
2. Preserve the existing website.
3. Use separate website and CRM application folders.
4. Explain major architecture decisions in documentation.
5. Build feature-by-feature, not as one unreviewable monolithic code change.
6. Keep each module maintainable.
7. Avoid unnecessary dependencies.
8. Follow current official documentation when tools allow.
9. Never invent API methods or library behavior.
10. Prefer established security patterns.
11. Use database migrations.
12. Write tests alongside critical features.
13. Never silently weaken security to make a feature work.
14. Never suppress TypeScript errors instead of fixing them.
15. Never expose service-role secrets in browser code.
16. Never fabricate backend functionality.
17. Never silently substitute mocked data for production data.
18. Never mark a feature completed until its acceptance criteria pass.
19. Never push or deploy without explicit approval.
20. Never perform destructive migrations without explicit approval.
21. Never enable real money movement without explicit approval and verified provider configuration.
22. Keep the existing website operational throughout development.

### CONTEXT AND PROGRESS MANAGEMENT

This is a long-running project spanning multiple work sessions. Follow the current owner instructions above in every session.

Maintain:

IMPLEMENTATION_PROGRESS.md

Record:
- Completed features.
- Remaining features.
- Current implementation phase.
- Architectural decisions.
- Pending dependencies.
- Known bugs.
- Test results.
- Required configuration.
- Next recommended action.

At the beginning of future sessions, read this file along with the architecture documentation to recover project context.

Do not duplicate previously implemented functionality.

### ENVIRONMENT MANAGEMENT

Create example configuration files showing required variable names.

For example:

SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY
SUPABASE_SERVICE_ROLE_KEY

R2_ACCOUNT_ID
R2_ACCESS_KEY_ID
R2_SECRET_ACCESS_KEY
R2_BUCKET_NAME

PAYMENT_PROVIDER
PAYMENT_PROVIDER_API_KEY
PAYMENT_WEBHOOK_SECRET

Adapt these names to the actual SDK and runtime conventions.

Server-only secrets must remain server-only.

Do not create fake production credentials.

Use .env.example files and keep real environment files out of Git.

### README AND SETUP GUIDES

Document:
- Prerequisites.
- Install commands.
- Development commands.
- Environment variables.
- Local database setup.
- Database migrations.
- Test commands.
- Build commands.
- Deployment strategy.
- Initial administrator provisioning.
- Free-tier limitations.
- Production readiness checklist.

A developer should be able to understand, run, and maintain this project from its documentation.

---

# PART 16 — FIRST EXECUTION INSTRUCTIONS

PLANNING FIRST. Do not start implementation until the owner has approved a scoped next task and its blocking requirements are answered.

Your first task is to inspect the actual 47accountants codebase and create a safe, technically accurate implementation plan.

Do not immediately generate hundreds of files.

Proceed in this order:

STEP 1:
Inspect the existing website, its dependencies, architecture, styling, assets, build commands, and Git state.

STEP 2:
Identify the current framework and determine the safest strategy for separating website/ and crm/.

STEP 3:
Extract the existing website's actual branding and visual design principles.

STEP 4:
Define the recommended CRM stack and explain compatibility with the existing website.

STEP 5:
Design the database architecture, authentication model, tenant isolation model, and document storage strategy.

STEP 6:
Prepare the proposed folder structure and detailed implementation roadmap.

STEP 7:
Create the relevant architecture documentation and update the sole canonical root IMPLEMENTATION_PROGRESS.md.

STEP 8:
Present the implementation approach and blocking owner decisions. Begin only the next phase explicitly authorized by the owner; an established approach alone is not authorization.

STEP 9:
After owner approval of the foundation/MVP scope, implement the selected staff/client workflow with real backend integration and tested permissions. Dashboard shells alone are not completed functionality.

STEP 10:
Continuously test both applications and report verified results.

### YOUR INITIAL RESPONSE MUST EXPLAIN

- What you discovered in my current 47accountants folder.
- What framework my existing website uses.
- How you will safely isolate the website and CRM.
- What backend architecture you recommend.
- How Supabase will be integrated.
- How customer document storage will work.
- How permissions and tenant isolation will work.
- How both applications will be run locally.
- How both applications can be deployed separately.
- The first concrete implementation steps.

After the initial audit, wait for owner agreement on the next scoped implementation task. Then follow the approved plan systematically.

### FINAL MISSION

Build an exceptional, genuinely functional, secure, maintainable Accounting CRM and Practice Management Platform for 47accountants.

The system must feel like premium commercial software, remain visually faithful to the existing 47accountants website, preserve the current website, support real employee and client workflows, and use a cost-conscious backend architecture that can scale as the business grows.

You are the lead architect and engineer.

Make careful technical decisions, write excellent code, validate your work, and build this system to a professional standard.
