import { guideDate, guides } from "./guides";
import badge from "../assets/image/LogoBadge.webp";
import teamMember1 from "../assets/image/team/teamMember1.webp";
import teamMember2 from "../assets/image/team/teamMember2-optimized.webp";
import teamMember3 from "../assets/image/team/teamMember3-optimized.webp";
import teamMember4 from "../assets/image/team/teamMember4-optimized.webp";
import teamMember5 from "../assets/image/team/teamMember5-optimized.webp";
import teamMember6 from "../assets/image/team/teamMember6-optimized.webp";

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  publishedAt: string;
  modifiedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  keyTakeaways: string[];
  keywords: string[];
  image: string;
  featured?: boolean;
  service?: string;
  template?: string;
}

export const BLOG_CATEGORIES = [
  "All",
  "E-commerce Accounting",
  "Managed Bookkeeping",
  "Global Tax 2026",
  "International Compliance",
  "Corporate Tax",
  "VAT & GST",
  "Practice Outsourcing",
  "Audit & Advisory",
] as const;

export type BlogCategory = typeof BLOG_CATEGORIES[number];

// Reliable, highly varied Unsplash image collection specifically selected for financial, tax, and corporate topics
const UNIQUE_FINANCE_IMAGES = [
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80&fm=jpg&fit=crop", // Accounting calculator & report
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&fm=jpg&fit=crop", // Analytics chart laptop
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80&fm=jpg&fit=crop", // Handshake business contract
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fm=jpg&fit=crop", // Businessman suit presentation
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&fm=jpg&fit=crop", // Desk planning laptop graphs
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80&fm=jpg&fit=crop", // Corporate office meeting
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80&fm=jpg&fit=crop", // Stock financial chart display
  "https://images.unsplash.com/photo-1542744094-3a31727223ec?w=800&q=80&fm=jpg&fit=crop", // Business team strategy board
  "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800&q=80&fm=jpg&fit=crop", // Glasses financial document review
  "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=800&q=80&fm=jpg&fit=crop", // Modern glass office skyscraper
  "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80&fm=jpg&fit=crop", // Financial advisor consultation
  "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800&q=80&fm=jpg&fit=crop", // Money currency & coins growth
  "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80&fm=jpg&fit=crop", // Banknotes cash management
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&fm=jpg&fit=crop", // Commercial architecture facade
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80&fm=jpg&fit=crop", // Executive team collaboration
  "https://images.unsplash.com/photo-1534536281715-e28d76741772?w=800&q=80&fm=jpg&fit=crop", // Global business handshake
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80&fm=jpg&fit=crop", // Modern workshop seminar
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80&fm=jpg&fit=crop", // Tech workstation dashboard
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80&fm=jpg&fit=crop", // Businesswoman presenting data
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&fm=jpg&fit=crop", // Online digital software interface
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80&fm=jpg&fit=crop", // Executive leader desk
  "https://images.unsplash.com/photo-1556742049-0a67daf40958?w=800&q=80&fm=jpg&fit=crop", // Point of sale payment terminal
  "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&q=80&fm=jpg&fit=crop", // Legal & tax balance scale
  "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80&fm=jpg&fit=crop", // Global currency notes
  "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=800&q=80&fm=jpg&fit=crop", // Female partner strategy discussion
];

const AUTHORS = [
  { name: "Muhammad Sheheryar Khan", role: "Managing Partner", avatar: teamMember1 },
  { name: "Khurram Iqbal", role: "Portfolio Manager", avatar: teamMember2 },
  { name: "Bilal Ahmed", role: "Portfolio Manager", avatar: teamMember3 },
  { name: "Mahmood Alam", role: "Chief Business Development Officer", avatar: teamMember4 },
  { name: "Zeeshan Ghafoor", role: "Portfolio Manager", avatar: teamMember6 },
  { name: "Uzair Muhammad", role: "Chief Technology Officer", avatar: teamMember5 },
];

interface CoreTopic {
  category: BlogCategory;
  title: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  keyTakeaways: string[];
  keywords: string[];
}

const BASE_TOPICS: CoreTopic[] = [
  {
    category: "Corporate Tax",
    title: "Global Corporate Tax Optimization & International Transfer Pricing 2026",
    excerpt: "Comprehensive 2026 blueprint for managing global corporate tax liabilities, BEPS 2.0 Pillar Two 15% minimum effective tax rates, and arm's length transfer pricing.",
    intro: "Operating across global jurisdictions in 2026 requires continuous oversight of international corporate tax regimes, OECD Pillar Two 15% global minimum tax standards, and dynamic transfer pricing documentation. Multinational enterprises must balance tax optimization with absolute compliance to protect margins and avoid double taxation.",
    sections: [
      {
        heading: "1. Navigating Pillar Two 15% Minimum Effective Tax Rates",
        body: "Under OECD BEPS 2.0 recommendations, multinational enterprises with revenues exceeding €750M are subject to a 15% global minimum effective tax rate. Multinational corporations must audit entity-level profits, domestic top-up taxes, and local incentive regimes to calculate true effective tax rates across all operating hubs."
      },
      {
        heading: "2. Strategic Arm's Length Transfer Pricing Documentation",
        body: "Tax authorities worldwide are enforcing stringent Master File and Local File transfer pricing documentation. Establishing clear arm's length pricing for intercompany service agreements, intellectual property licensing, and management fee allocations prevents aggressive cross-border audit adjustments."
      },
      {
        heading: "3. Maximizing Cross-Border Tax Credits & Permanent Establishment Safety",
        body: "Remote workforces and global executive hubs increase the risk of accidental Permanent Establishment (PE) creation. Implementing proactive PE risk mapping alongside double taxation treaty (DTT) relief mechanisms ensures foreign tax credits are fully offset against home country tax obligations."
      }
    ],
    keyTakeaways: [
      "Perform quarterly effective tax rate calculations to assess Pillar Two top-up tax liabilities.",
      "Maintain updated Master File and Local File transfer pricing documentation across all subsidiaries.",
      "Establish strict remote work policies to prevent unintended Permanent Establishment creation."
    ],
    keywords: ["Global Corporate Tax 2026", "BEPS 2.0 Pillar Two", "Transfer Pricing Strategy", "Double Tax Treaties", "Permanent Establishment"]
  },
  {
    category: "International Compliance",
    title: "Global Digital Tax Compliance & Real-Time E-Invoicing Mandates 2026",
    excerpt: "Essential roadmap for multinational enterprises adopting mandatory e-invoicing standards, continuous transaction controls (CTC), and digital tax filing API integrations.",
    intro: "Tax administrations globally are accelerating the transition to real-time e-invoicing and Continuous Transaction Controls (CTC). From Europe to Latin America and Asia-Pacific, static annual reporting is rapidly giving way to live digital transaction validation directly connected to government tax servers.",
    sections: [
      {
        heading: "1. The Shift to Real-Time Continuous Transaction Controls (CTC)",
        body: "CTC frameworks require businesses to transmit structured XML or JSON invoice data to central tax authorities prior to issuing final invoices to buyers. Real-time validation eliminates delayed VAT/GST fraud, but requires 99.9% uptime from enterprise ERP billing connectors."
      },
      {
        heading: "2. Standardizing Global ERP Billing & Tax Engines",
        body: "Fragmented financial legacy systems risk immediate operational halts if local tax APIs reject invoice schemas. Implementing unified tax determination engines within SAP, Oracle, or Microsoft Dynamics ensures real-time compliance across diverse tax rates and jurisdictions."
      },
      {
        heading: "3. Data Security & Cross-Border API Interoperability",
        body: "Maintaining real-time connections with tax authority endpoints introduces strict data security and compliance obligations. Enterprises must enforce bank-grade TLS encryption, automated audit logs, and digital signature validation across all billing pipelines."
      }
    ],
    keyTakeaways: [
      "Audit existing ERP and billing systems for real-time XML/JSON e-invoicing readiness.",
      "Implement centralized tax determination software to manage fluctuating global tax rates automatically.",
      "Establish failover queue protocols to prevent billing disruptions during tax authority server downtime."
    ],
    keywords: ["Global E-Invoicing 2026", "CTC Compliance", "Digital Tax Engine", "ERP Tax Integration", "Real Time VAT Compliance"]
  },
  {
    category: "VAT & GST",
    title: "International VAT & GST Cross-Border E-Commerce Regulations 2026",
    excerpt: "In-depth guide to cross-border VAT/GST registration thresholds, One Stop Shop (OSS) filings, digital service tax rules, and reverse charge mechanisms.",
    intro: "Cross-border e-commerce and SaaS expansion require careful tracking of indirect tax liabilities. In 2026, tax authorities enforce strict destination-based VAT/GST rules, placing the burden of tax collection on foreign sellers and marketplace facilitators regardless of physical presence.",
    sections: [
      {
        heading: "1. Destination-Based VAT/GST Taxation & OSS Simplifications",
        body: "Under destination-based principles, indirect tax is levied in the jurisdiction where the consumer receives digital goods or services. Single-window systems like the EU One Stop Shop (OSS) allow non-resident vendors to report and remit VAT across multiple countries through a single quarterly return."
      },
      {
        heading: "2. Marketplace Facilitator & Digital Platform Deemed Supplier Rules",
        body: "E-commerce platforms and digital marketplaces are increasingly categorized as 'deemed suppliers' responsible for collecting and remitting VAT/GST on third-party merchant sales. Merchants must coordinate data feeds to avoid double taxation."
      },
      {
        heading: "3. Business-to-Business (B2B) Reverse Charge Optimization",
        body: "For B2B cross-border services, applying the reverse charge mechanism transfers VAT/GST accounting responsibility to the business recipient. Verifying valid tax identification numbers prior to transaction settlement eliminates unnecessary foreign VAT cash lockups."
      }
    ],
    keyTakeaways: [
      "Utilize One Stop Shop (OSS) frameworks to simplify cross-border B2C indirect tax reporting.",
      "Validate customer tax registration numbers automatically to apply B2B reverse charge rules accurately.",
      "Audit marketplace sales reports to ensure platform facilitators are correctly remitting taxes on your behalf."
    ],
    keywords: ["Cross Border VAT 2026", "Global GST Rules", "One Stop Shop OSS", "Digital Services Tax", "B2B Reverse Charge"]
  },
  {
    category: "Practice Outsourcing",
    title: "Scaling Accounting Practices Globally: The Power of White-Label Subcontracting",
    excerpt: "How accounting firms can delegate bookkeeping and year-end preparation while keeping control of client relationships.",
    intro: "Accounting practices worldwide face intense margin pressure and severe local recruitment shortages. Forward-thinking partners are transforming their operating model by delegating routine compliance, bookkeeping, and payroll tasks to specialized white-label subcontracted accounting teams.",
    sections: [
      {
        heading: "1. Solving the Global Accountant Recruitment Shortage",
        body: "Before delegating work, list the files due this month and the hours your reviewers can spare. Start with repeatable tasks such as matching bank transactions and documenting discrepancies. Agree who resolves questions and who approves each file."
      },
      {
        heading: "2. Access and confidentiality",
        body: "Dedicated subcontracted staff operate directly within your existing cloud software ecosystem (Xero, QuickBooks, Sage) using your domain email addresses. Agree access permissions, confidentiality terms and file retention procedures before sharing any records."
      },
      {
        heading: "3. Shifting Practice Revenues to High-Margin Business Advisory",
        body: "Offloading year-end accounts preparation, tax filing, and recurring bookkeeping frees practice partners to deliver strategic CFO advisory, cash flow modeling, and M&A consulting—unlocking significant revenue growth."
      }
    ],
    keyTakeaways: [
      "Outsource repetitive compliance tasks to expand client handling capacity without increasing fixed payroll.",
      "Ensure white-label subcontract partners adhere to strict international data privacy and security standards.",
      "Reposition internal senior staff toward client relationship management and strategic business advisory."
    ],
    keywords: ["Accounting Practice Outsourcing", "White Label Bookkeeping", "Subcontract Accounting", "Firm Scaling Strategy", "Virtual CFO Services"]
  },
  {
    category: "Audit & Advisory",
    title: "Statutory Financial Audits & ESG Disclosures for Mid-Market Enterprises 2026",
    excerpt: "Comprehensive guide to statutory audit preparation, internal control frameworks, fraud prevention, and ESG sustainability accounting standards in 2026.",
    intro: "As financial reporting standards mature globally, mid-market businesses face elevated scrutiny from external auditors, financial institutions, and regulators. Integrating robust internal controls with Environmental, Social, and Governance (ESG) disclosures is now vital for audit readiness and investor confidence.",
    sections: [
      {
        heading: "1. Streamlining Statutory Audit Preparation & Documentation",
        body: "Preparing complete audit workpapers, balance sheet reconciliations, and revenue recognition schedules prior to audit fieldwork dramatically reduces audit turnaround times and minimizes billable auditor hours."
      },
      {
        heading: "2. Strengthening Digital Internal Controls & Segregation of Duties",
        body: "Auditors place heavy emphasis on digital IT controls, user access permissions, and automated payment approval chains. Establishing strict segregation of duties prevents corporate fraud and satisfies internal audit mandates."
      },
      {
        heading: "3. Operationalizing ESG Disclosures in Annual Reports",
        body: "Institutional lenders and equity partners mandate verified carbon accounting, diversity metrics, and governance protocols. Embedding ESG metrics directly into financial reporting systems elevates business valuation and borrowing terms."
      }
    ],
    keyTakeaways: [
      "Conduct pre-audit readiness reviews to resolve accounting queries before formal fieldwork begins.",
      "Enforce automated dual-authorization workflows for all enterprise disbursements.",
      "Align sustainability reporting with recognized global ESG reporting frameworks."
    ],
    keywords: ["Statutory Audit 2026", "Internal Controls Framework", "ESG Financial Accounting", "Pre Audit Preparation", "Corporate Fraud Prevention"]
  },
  {
    category: "Global Tax 2026",
    title: "Executive Profit Extraction & Spousal Tax Efficiency Strategies 2026",
    excerpt: "Strategic guide for company directors and enterprise owners on tax-efficient salary, dividend distributions, pension contributions, and asset structuring.",
    intro: "Optimizing executive compensation requires a holistic strategy balancing salary extractions, dividend payouts, pension contributions, and personal asset holdings. Compare the options with a professional familiar with the jurisdictions involved before making changes.",
    sections: [
      {
        heading: "1. Structuring Optimal Director Salary & Dividend Mix",
        body: "Combining a tax-efficient base salary with scheduled dividend distributions from post-tax profits minimizes personal income tax and social security contributions. Strategic timing of dividend declarations helps utilize annual lower tax brackets."
      },
      {
        heading: "2. Employer Pension Contributions as Tax-Deductible Profit Extraction",
        body: "Before choosing a pension contribution, ask a local adviser to check the plan rules, applicable limits and tax treatment for both the company and the director."
      },
      {
        heading: "3. Family Holding Companies & Asset Protection Structures",
        body: "Utilizing family holding companies or joint shareholding arrangements distributes investment earnings tax-efficiently across family members, insulating operating business assets from trading liabilities."
      }
    ],
    keyTakeaways: [
      "Balance director salary and dividend distributions to optimize annual personal tax brackets.",
      "Check the tax treatment of pension contributions in your jurisdiction.",
      "Structure asset holding companies to separate wealth accumulation from operational trading risks."
    ],
    keywords: ["Executive Tax Strategy 2026", "Dividend Optimization", "Director Salary Tax", "Corporate Pension Contribution", "Wealth Protection"]
  }
];

export const FEATURED_OUTSOURCED_BOOKKEEPING_BLOG: BlogPost = {
  id: "featured-outsourced-bookkeeping-blog",
  slug: "beyond-cost-cutting-why-global-businesses-are-re-thinking-outsourced-bookkeeping",
  title: "Beyond Cost Cutting: Why Global Businesses Are Re-Thinking Outsourced Bookkeeping",
  category: "Managed Bookkeeping",
  date: "February 10, 2026",
  publishedAt: "2026-02-10",
  modifiedAt: "2026-02-10",
  readTime: "5 min read",
  author: AUTHORS[3], // Mahmood Alam - Chief Business Development Officer
  image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80&fm=jpg&fit=crop",
  featured: true,
  excerpt:
    "While saving money is certainly one of the benefits, it's no longer the main reason businesses choose to outsource bookkeeping. Discover why global firms in the UK, USA, Canada, Australia, NZ & Middle East are choosing strategic bookkeeping partners.",
  intro:
    "When people hear the term outsourced bookkeeping, the first thing that usually comes to mind is cutting costs. While saving money is certainly one of the benefits, it’s no longer the main reason businesses choose to outsource. Over the past few years, we’ve spoken with business owners, finance managers, and accountancy firms across the UK, USA, Canada, Australia, New Zealand, and the Middle East. One thing has become clear: businesses are looking for reliable financial support that allows them to grow without increasing internal pressure. Bookkeeping is the foundation of every business. If it’s not accurate or up to date, every financial report, cash flow forecast, VAT return, and business decision becomes harder.",
  sections: [
    {
      heading: "The Challenge Many Businesses Face",
      body: "As businesses grow, so does the volume of financial transactions. Invoices need to be processed, bank accounts reconciled, expenses recorded, suppliers managed, and financial records kept current. Before long, bookkeeping becomes a full-time responsibility. Hiring additional staff isn’t always the answer. Recruitment takes time, experienced professionals can be difficult to find, and the ongoing costs of salaries, training, software, and employee benefits quickly add up. That’s why many businesses are looking for a different approach.",
    },
    {
      heading: "Outsourcing Gives You More Than Extra Capacity",
      body: "A professional bookkeeping partner doesn’t just take work off your desk. They provide consistency, accuracy, and the confidence that your financial records are being maintained properly every day. Instead of worrying about who’s available, who’s on leave, or whether transactions have been processed correctly, you can focus on running and growing your business. For accountancy firms, outsourcing also creates flexibility during busy periods. Your team can concentrate on advisory work and client relationships while routine bookkeeping is handled efficiently in the background.",
    },
    {
      heading: "Technology Has Changed Everything",
      body: "Cloud accounting software has made outsourcing easier than ever. Whether you’re using Xero, QuickBooks Online, Sage, or another cloud platform, your bookkeeping can be completed securely and collaboratively from anywhere in the world. The result is faster communication, real-time financial information, and a smoother workflow for everyone involved.",
    },
    {
      heading: "Why Trust Matters",
      body: "Choosing an outsourcing partner isn’t simply about finding someone who can enter transactions. It’s about finding a team you can rely on. You need people who understand deadlines, communicate clearly, protect confidential information, and consistently deliver accurate work. At 47 Accountants, we discuss your software, reporting needs and deadlines before agreeing a scope of work.",
    },
    {
      heading: "What to Include in a Quote Request",
      body: "Start with your accounting platform, the number of bank accounts and monthly transactions, and the last period you reconciled. If you run a practice, include the approximate number of files and your review deadlines. Share a summary first and keep client records private until access arrangements are agreed.",
    },
    {
      heading: "Giving You Confidence for Better Business Decisions",
      body: "If you’re exploring outsourced bookkeeping or simply want additional support for your existing team, we’d be happy to have a conversation. Because great bookkeeping isn’t just about keeping your accounts up to date—it’s about giving you the confidence to make better business decisions.",
    },
  ],
  keyTakeaways: [
    "Outsourced bookkeeping provides consistency, accuracy, and strategic growth capacity beyond simple cost reduction.",
    "Cloud accounting platforms (Xero, QuickBooks, Sage) enable secure, real-time global financial collaboration.",
    "Ask for a written scope that separates initial cleanup from ongoing bookkeeping.",
  ],
  keywords: [
    "Outsourced Bookkeeping 2026",
    "Mahmood Alam",
    "Cloud Accounting",
    "Bookkeeping Quote",
    "Global Practice Delegation",
    "UK USA Canada Australia Middle East Bookkeeping",
  ],
};

const ORIGINAL_TOPIC_DATES = [
  { display: "February 2, 2026", iso: "2026-02-02" },
  { display: "March 3, 2026", iso: "2026-03-03" },
  { display: "April 4, 2026", iso: "2026-04-04" },
  { display: "May 5, 2026", iso: "2026-05-05" },
  { display: "June 6, 2026", iso: "2026-06-06" },
  { display: "July 7, 2026", iso: "2026-07-07" },
] as const;

const toSlug = (title: string): string =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Only genuinely distinct editorial topics are published. The previous build
 * expanded these six source articles into 100 near-duplicate variations; those
 * synthetic variants are intentionally excluded from navigation and indexing.
 */
export const ORIGINAL_BLOG_POSTS: BlogPost[] = BASE_TOPICS.map((topic, index) => ({
  id: `blog-post-${index + 1}`,
  slug: toSlug(topic.title),
  title: topic.title,
  category: topic.category,
  date: ORIGINAL_TOPIC_DATES[index].display,
  publishedAt: ORIGINAL_TOPIC_DATES[index].iso,
  modifiedAt: ORIGINAL_TOPIC_DATES[index].iso,
  readTime: `${7 + (index % 3)} min read`,
  author: AUTHORS[index],
  excerpt: topic.excerpt,
  intro: topic.intro,
  sections: topic.sections,
  keyTakeaways: topic.keyTakeaways,
  keywords: topic.keywords,
  image: UNIQUE_FINANCE_IMAGES[index],
  featured: index === 3,
}));

const practicalGuides: BlogPost[] = guides.map(guide => ({
  ...guide,
  id: guide.slug,
  date: "16 December 2026",
  publishedAt: guideDate,
  modifiedAt: guideDate,
  readTime: Math.ceil([guide.intro, ...guide.sections.map(section => section.body)].join(" ").split(/\s+/).length / 200) + " min read",
  author: { name: "47 Accountants", role: "Editorial team", avatar: badge },
}));

export const ALL_BLOG_POSTS: BlogPost[] = [
  ...practicalGuides,
  FEATURED_OUTSOURCED_BOOKKEEPING_BLOG,
  ...ORIGINAL_BLOG_POSTS,
];
