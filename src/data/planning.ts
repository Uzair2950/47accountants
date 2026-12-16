export const tools = [
  { path: "/tools/bookkeeping-cost-estimator", name: "Bookkeeping cost estimator", description: "Estimate monthly bookkeeping hours and in-house costs from transaction volume, processing time, review work and your own hourly cost." },
  { path: "/tools/profitability-calculator", name: "Profitability calculator", description: "Calculate operating profit, margin and break-even revenue for a business or project using your fixed costs and variable expenses." },
  { path: "/tools/outsourcing-capacity-calculator", name: "Outsourcing capacity calculator", description: "Find how many client files your accounting firm can finish before a deadline with extra preparation hours and limited reviewer time." },
];

export const toolHub = { path: "/tools", name: "Accounting calculators", description: "Plan bookkeeping costs, check profitability or estimate how many files your practice can review. Use your own assumptions in three free calculators." };

export const sectors = [
  { path: "/industries/saas-accounting", name: "SaaS accounting services", description: "Reconcile recurring subscriptions, annual prepayments and gateway payouts. Get a monthly revenue schedule and a clear record of billing exceptions." },
  { path: "/industries/marketing-agency-accounting", name: "Accounting for marketing agencies", description: "Track retainers, contractor bills and advertising spend by client. Compare project margins and identify expenses still waiting for reimbursement." },
  { path: "/industries/startup-accounting", name: "Accounting for startups", description: "Build a first monthly close, separate funding from trading activity and track cash runway with bookkeeping support for a growing startup." },
  { path: "/industries/professional-services-accounting", name: "Professional services accounting", description: "Connect time records, work in progress, invoices and receipts for a professional services firm. See which jobs need billing or collection follow-up." },
];

export const planningPages = [toolHub, ...tools, ...sectors];
