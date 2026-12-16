import {
  Users2,
  ShieldCheck,
  Zap,
  TrendingUp,
  Lock,
  FileCheck,
  Sparkles,
  Award,
  LucideIcon,
} from "lucide-react";

export interface Metric {
  value: string;
  label: string;
  desc: string;
}

export interface ValuePillar {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface EngagementFAQ {
  question: string;
  answer: string;
}

export interface EngagementPageData {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  heroDesc: string;
  heroImage: string;
  metrics: Metric[];
  pillars: ValuePillar[];
  process: ProcessStep[];
  capabilities?: string[];
  faqs: EngagementFAQ[];
}

export const engagementData: Record<string, EngagementPageData> = {
  "for-businesses": {
    slug: "for-businesses",
    title: "Full-Service Accounting Built for Growing Businesses",
    subtitle: "Bookkeeping and reporting for international businesses",
    badge: "Direct Business Solutions",
    heroDesc:
      "Get help reconciling payments, preparing monthly reports and organising payroll. Tell us where your business is registered and where you operate so we can confirm filing support and provide a custom quote.",
    heroImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=800&fit=crop",
    metrics: [
      {
        value: "Books",
        label: "Monthly close",
        desc: "Reconcile accounts and flag missing records.",
      },
      {
        value: "Reports",
        label: "Financial statements",
        desc: "Review income, expenses and balances.",
      },
      {
        value: "Filings",
        label: "Local requirements",
        desc: "Confirm coverage for each jurisdiction.",
      },
    ],
    pillars: [
      {
        icon: Zap,
        title: "Hassle-Free Accountant Switch",
        desc: "With your permission, we coordinate records and agree a handover date with your previous accountant.",
      },
      {
        icon: Users2,
        title: "Dedicated Senior Accountant",
        desc: "Agree who will handle your records, respond to questions and review reports.",
      },
      {
        icon: Award,
        title: "A quote for your workload",
        desc: "Your quote reflects transaction volume, software, reporting frequency and any catch-up work.",
      },
      {
        icon: ShieldCheck,
        title: "Proactive Tax Minimization",
        desc: "We don't just record history—we actively analyze legal opportunities to structure salary/dividends, capital allowances, and allowable expenses.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Initial consultation",
        desc: "We review your current accounting software, tax filings, and ledger structures to identify missing records and agree the work required.",
      },
      {
        step: "02",
        title: "Zero-Downtime Professional Transfer",
        desc: "We agree a transition schedule based on the records available.",
      },
      {
        step: "03",
        title: "Software Optimization & Account Assignment",
        desc: "We configure your cloud ledger (Xero, QuickBooks, Dext) and assign your dedicated senior accountant to manage ongoing operations.",
      },
      {
        step: "04",
        title: "Ongoing Monthly Management & Tax Advisory",
        desc: "Receive monthly reconciled accounts, proactive tax alerts, and scheduled strategy sessions to accelerate your business growth.",
      },
    ],
    capabilities: [
      "Managed Day-to-Day Bookkeeping & Bank Reconciliations",
      "Corporation Tax (CT600) & Self-Assessment Returns",
      "Quarterly Making Tax Digital (MTD) VAT Submissions",
      "Weekly/Monthly PAYE Payroll & Auto-Enrolment Pensions",
      "Year-End Statutory Accounts for Companies House",
      "Fractional CFO Advisory & Cash Runway Forecasting",
    ],
    faqs: [
      {
        question: "How difficult is it to switch accountants to 47 Accountants?",
        answer:
          "Give us your current reporting dates and accounting software. We can then agree a handover plan with you.",
      },
      {
        question: "Will there be any downtime in my business accounting during the move?",
        answer:
          "We check the cutover date, outstanding transactions and bank feeds with you to minimise disruption.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Tell us which services you need, your monthly transaction volume and any deadlines. We will confirm the scope and price before work begins.",
      },
    ],
  },

  "outsource-workload": {
    slug: "outsource-workload",
    title: "White-Label Accounting & Workload Delegation for Firms",
    subtitle: "White-label accounting for busy practices",
    badge: "Firms & Practice Delegation",
    heroDesc:
      "Delegate bookkeeping, payroll preparation and year-end working papers to a remote team. Your firm keeps the client relationship and final approval. Share your file volumes and deadlines for a tailored quote.",
    heroImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop",
    metrics: [
      {
        value: "Scope",
        label: "Work allocation",
        desc: "Choose the files and tasks you want to delegate.",
      },
      {
        value: "Review",
        label: "Quality checks",
        desc: "Agree the checklist and turnaround for each file.",
      },
      {
        value: "Handover",
        label: "Your brand",
        desc: "Keep client communications with your firm.",
      },
    ],
    pillars: [
      {
        icon: Lock,
        title: "Strict White-Label & NDA Protection",
        desc: "We work strictly behind the scenes under your firm's brand. We sign binding non-disclosure & non-compete agreements—we never contact your clients.",
      },
      {
        icon: TrendingUp,
        title: "Elastic Seasonal Capacity",
        desc: "Scale your capacity seamlessly during tax season (Jan/Jan-Apr peak) without taking on permanent salary liabilities during slower quarters.",
      },
      {
        icon: Sparkles,
        title: "Xero and QuickBooks support",
        desc: "Our team holds certifications in Xero and QuickBooks. We agree the file structure and review checklist with your practice.",
      },
      {
        icon: FileCheck,
        title: "2-Tier Quality Control Review",
        desc: "Every completed tax computation, ledger reconciliation, and statutory account pack undergoes a thorough senior manager audit before delivery back to your practice.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Partnership Agreement & NDA Sign-Off",
        desc: "Agree confidentiality terms, turnaround times and approval responsibilities before sharing client information.",
      },
      {
        step: "02",
        title: "Workload Allocation & Workflow Integration",
        desc: "Invite named team members through your accounting platform with access limited to the agreed tasks. Keep passwords private.",
      },
      {
        step: "03",
        title: "Execution & Senior Manager Audit",
        desc: "We prepare working papers and reconciliations against your checklist and flag unresolved queries.",
      },
      {
        step: "04",
        title: "Review-Ready White-Label Delivery",
        desc: "Receive finalized, review-ready accounting packages formatted to your practice standards, ready for partner sign-off and client delivery.",
      },
    ],
    capabilities: [
      "White-Label Year-End Statutory Accounts & Tax Prep (CT600 / 1120)",
      "Ongoing & Historic Catch-Up Bookkeeping Delegation",
      "VAT Return Reconciliations & MTD Submissions",
      "Payroll & Pension Auto-Enrolment Back-Office Processing",
      "Management Accounts & Custom Financial Dashboards",
      "Audit Support Workpaper Preparation & Asset Schedules",
    ],
    faqs: [
      {
        question: "Will 47 Accountants ever contact our clients directly?",
        answer:
          "Your team manages client communication. We route questions and working papers to your designated reviewer.",
      },
      {
        question: "How do you handle data security and GDPR compliance for partner firms?",
        answer:
          "Before sharing records, agree the approved systems, individual permissions, storage locations and retention requirements with our team.",
      },
      {
        question: "Can we use 47 Accountants on a project-by-project or seasonal basis?",
        answer:
          "Yes. Tell us the number of files, tasks and deadlines for the project and we will prepare a custom quote.",
      },
    ],
  },
};
