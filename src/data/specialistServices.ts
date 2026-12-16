import { BookOpen, Calculator, ShoppingBag } from "lucide-react";
import type { ServiceData } from "./servicesData";

export interface SpecialistService extends ServiceData {
  example: {
    title: string;
    rows: [string, string][];
    note: string;
  };
}

export const specialistServices: Record<string, SpecialistService> = {
  "xero-bookkeeping": {
    slug: "xero-bookkeeping",
    title: "Xero Bookkeeping",
    badge: "Xero certified team members",
    subtitle: "A monthly close for your Xero organisation",
    shortDesc: "Reconcile Xero bank feeds, review unpaid invoices and prepare monthly reports across currencies for your business or accounting practice.",
    heroDesc: "We match bank activity to invoices and bills, investigate unreconciled items and prepare monthly reports. Keep your existing Xero organisation and choose the work you want us to handle remotely.",
    heroImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=800&fit=crop",
    icon: BookOpen, accentColor: "var(--color-gold-primary)", softBg: "var(--color-gold-soft)",
    example: {
      title: "Matching a customer payment",
      rows: [["Invoice total", "€1,200"], ["Processing fee", "−€36"], ["Bank deposit", "€1,164"]],
      note: "The payout statement explains the €36 difference. We match the deposit to the invoice and show the fee separately so the customer balance clears.",
    },
    keyMetrics: [
      {value:"Feeds", label:"Bank reconciliation", desc:"Match statement lines to existing records."},
      {value:"Bills", label:"Supplier balances", desc:"Check open bills and outstanding credits."},
      {value:"Close", label:"Monthly reports", desc:"Review the ledger before sharing reports."},
    ],
    features: [
      {title:"Bank feed checks",desc:"Compare imported transactions with statements to spot gaps and duplicates."},
      {title:"Invoice matching",desc:"Allocate receipts to invoices and identify partial payments and overpayments."},
      {title:"Supplier bills",desc:"Check bills against payments and list missing receipts or supporting documents."},
      {title:"Tracking categories",desc:"Review how costs are split between projects, departments or locations."},
      {title:"Foreign currency balances",desc:"Check settlement amounts against the source currency and flag unexplained differences."},
      {title:"Month-end reporting",desc:"Prepare a profit and loss report, balance sheet and list of items needing your decision."},
    ],
    targetAudience: [
      {title:"International teams",desc:"Reconcile accounts across currencies and share a consistent reporting pack."},
      {title:"Project businesses",desc:"See where costs have been assigned and which invoices remain open."},
      {title:"Xero practices",desc:"Delegate selected organisations using your own file review checklist."},
    ],
    process: [
      {step:"01",title:"Define the period",desc:"Identify the last reconciled date and reports you need."},
      {step:"02",title:"Arrange access",desc:"Invite the agreed team members with appropriate permissions."},
      {step:"03",title:"Resolve differences",desc:"Review unmatched transactions and send one list of questions."},
      {step:"04",title:"Share reports",desc:"Hand over the reconciliations, reports and any outstanding decisions."},
    ],
    benefits: [
      {title:"A clear starting balance",desc:"Compare the first statement with the last completed reconciliation."},
      {title:"Visible exceptions",desc:"Identify old invoices, duplicate entries and missing bills in one place."},
      {title:"A repeatable close",desc:"Agree a reporting calendar that fits your time zone and review cycle."},
    ],
    faqs: [
      {question:"Can you work in my current Xero organisation?",answer:"Yes. We agree access with you after confirming scope. Keep your login private and invite each approved user separately."},
      {question:"Can you catch up old periods?",answer:"Tell us how many months are outstanding, the number of accounts and whether previous periods are locked. We scope historical cleanup separately from ongoing bookkeeping."},
      {question:"How do you quote for Xero bookkeeping?",answer:"We consider bank accounts, monthly transactions, currencies and reporting needs. Firms can provide the number of organisations and the tasks required for each."},
    ],
  },
  "quickbooks-bookkeeping": {
    slug:"quickbooks-bookkeeping",
    title:"QuickBooks Bookkeeping",
    badge:"QuickBooks certified team members",
    subtitle:"Clean up and maintain QuickBooks Online",
    shortDesc:"Get help with QuickBooks Online cleanup, bank and credit card reconciliations, undeposited funds and monthly reporting.",
    heroDesc:"If cash in the bank differs from your reports, we trace deposits, check duplicate entries and reconcile your QuickBooks Online accounts. We also prepare monthly files for accounting firms worldwide.",
    heroImage:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
    icon:Calculator, accentColor:"var(--color-gold-primary)", softBg:"var(--color-gold-soft)",
    example:{
      title:"Tracing a grouped deposit",
      rows:[["First payment","$850"],["Second payment","$650"],["Single bank deposit","$1,500"]],
      note:"Two recorded payments explain the bank deposit. We check the deposit detail before matching it so the same sale does not appear twice.",
    },
    keyMetrics:[
      {value:"Review",label:"File health",desc:"Find duplicate income and old balances."},
      {value:"Match",label:"Bank deposits",desc:"Trace receipts through clearing accounts."},
      {value:"Report",label:"Month-end pack",desc:"See balances and open questions together."},
    ],
    features:[
      {title:"Account cleanup",desc:"Identify unused accounts, inconsistent expense categories and entries needing approval."},
      {title:"Bank and card matching",desc:"Check each closing balance against the statement and flag missing activity."},
      {title:"Undeposited funds",desc:"Trace grouped customer receipts to deposits and investigate old unmatched balances."},
      {title:"Receivables and payables",desc:"Review unapplied credits, open invoices and overdue supplier bills."},
      {title:"Class and location review",desc:"Where enabled, check how income and expenses are assigned to business units."},
      {title:"Month-end handover",desc:"Provide reconciliations, financial statements and notes for the person approving the file."},
    ],
    targetAudience:[
      {title:"Owner-managed companies",desc:"Resolve bank differences before relying on your monthly numbers."},
      {title:"Businesses catching up",desc:"Bring several months of incomplete records into a consistent reporting period."},
      {title:"Accounting practices",desc:"Hand off preparation while keeping final review and client contact in your firm."},
    ],
    process:[
      {step:"01",title:"Set boundaries",desc:"Confirm the edition, fiscal period and any closed dates."},
      {step:"02",title:"Review the file",desc:"Compare trial balances, statements and the reconciliation history."},
      {step:"03",title:"Agree corrections",desc:"Discuss proposed changes before adjusting prior periods."},
      {step:"04",title:"Reconcile and report",desc:"Deliver the updated reports and list items awaiting evidence."},
    ],
    benefits:[
      {title:"Traceable deposits",desc:"See how individual receipts relate to bank deposits."},
      {title:"Documented changes",desc:"Keep a record of cleanup decisions for your accountant."},
      {title:"Consistent reporting",desc:"Use agreed classifications when comparing one month with another."},
    ],
    faqs:[
      {question:"Do you work with QuickBooks Desktop?",answer:"This service focuses on QuickBooks Online. If you use Desktop, include your edition and country in your enquiry so we can assess compatibility."},
      {question:"Will you change earlier financial years?",answer:"We identify closed periods during scoping. We agree any proposed changes with you and your local adviser before editing prior-year entries."},
      {question:"What affects the quote?",answer:"Include the months outstanding, bank and card accounts, approximate monthly activity and any payment integrations. For multiple files, tell us how often you need each one reviewed."},
    ],
  },
  "ecommerce-accounting": {
    slug:"ecommerce-accounting",
    title:"E-commerce Accounting",
    badge:"Online stores and marketplaces",
    subtitle:"Follow each payout from checkout to bank",
    shortDesc:"Reconcile Shopify, Amazon and payment processor payouts, refunds, fees and inventory costs across storefronts and currencies.",
    heroDesc:"A bank deposit rarely tells you what your store sold. We break down marketplace settlements, payment fees, returns and reserves so you can compare performance across channels and currencies.",
    heroImage:"https://images.unsplash.com/photo-1556742049-0a67daf40958?w=1200&h=800&fit=crop",
    icon:ShoppingBag, accentColor:"var(--color-gold-primary)", softBg:"var(--color-gold-soft)",
    example:{
      title:"From checkout to payout",
      rows:[["Gross orders","$10,000"],["Refunds","−$600"],["Platform fees","−$300"],["Reserve held","−$100"],["Bank payout","$9,000"]],
      note:"We track the $100 reserve separately and check it against a later release. This simplified example excludes sales taxes and currency conversion.",
    },
    keyMetrics:[
      {value:"Orders",label:"Sales activity",desc:"Separate discounts, returns and shipping."},
      {value:"Payouts",label:"Settlement checks",desc:"Trace fees and reserves to each deposit."},
      {value:"Margin",label:"Channel reports",desc:"Compare sales and costs by storefront."},
    ],
    features:[
      {title:"Shopify settlements",desc:"Match order summaries to payment provider reports and payouts."},
      {title:"Amazon seller statements",desc:"Separate sales, fulfilment charges, refunds and reserves by settlement period."},
      {title:"Stripe and PayPal",desc:"Review transaction fees, chargebacks and transfers between payment accounts."},
      {title:"Stock and cost of sales",desc:"Compare inventory reports with purchases and flag discrepancies for review."},
      {title:"Cross-border sales",desc:"Group activity by currency and market for review with your local tax adviser."},
      {title:"Channel profitability",desc:"Compare net sales, platform fees and product costs using consistent definitions."},
    ],
    targetAudience:[
      {title:"Direct-to-consumer stores",desc:"Understand deposits when customers use different payment methods."},
      {title:"Marketplace sellers",desc:"Track balances held back across overlapping settlement periods."},
      {title:"Multi-channel brands",desc:"Bring several sales channels into a single monthly reporting pack."},
    ],
    process:[
      {step:"01",title:"Map your channels",desc:"List storefronts, payment providers, banks and currencies."},
      {step:"02",title:"Check integrations",desc:"Identify which system records each sale to avoid double counting."},
      {step:"03",title:"Match settlements",desc:"Trace batches to bank deposits and investigate differences."},
      {step:"04",title:"Review margins",desc:"Share channel results and list outstanding reserves or returns."},
    ],
    benefits:[
      {title:"Clearer revenue",desc:"Distinguish customer orders from net bank transfers."},
      {title:"Visible costs",desc:"See how fulfilment fees and returns affect each channel."},
      {title:"Useful tax records",desc:"Provide a sales breakdown for the professional responsible for each filing."},
    ],
    faqs:[
      {question:"Can you reconcile more than one store?",answer:"Yes. List the stores, currencies and payment providers in your request. We agree which reports should be separate and which should be consolidated."},
      {question:"Does this include VAT, GST or sales tax filing?",answer:"The bookkeeping scope can include sales summaries by market. Filing support depends on your registrations and jurisdiction and must be confirmed separately."},
      {question:"What do you need for a quote?",answer:"Approximate orders per month, sales channels, payout currencies and your ledger software are enough to start. Keep customer details and financial documents out of the form."},
    ],
  },
};
