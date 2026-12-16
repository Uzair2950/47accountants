import { useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Breadcrumbs from "../component/common/Breadcrumbs";
import Link from "../component/common/PageLink";
import { sectors, tools } from "../data/planning";
import NotFound from "./NotFound";
import "../css/services/service-page.css";

const workflows = {
  "saas-accounting": {
    question: "Why did receipts grow faster than recurring revenue?",
    records: "We match subscription IDs across the billing export, credit notes, processor settlements and bank deposits. Upgrades, refunds and failed collections go into separate lists so your team can trace a variance back to a subscription.",
    example: "An annual subscription of 1,200 starts on the first day of the month. If the agreed policy allocates it evenly over 12 months, the first month accounts for 100 and 1,100 remains for later periods. A processor fee changes the deposit, so we show it separately.",
    report: "Receive an opening-to-closing deferred revenue schedule, payment reconciliation and list of changes requiring approval. We agree how to handle usage charges and currency differences before preparing the schedule.",
    practice: "Give your reviewer the billing cut-off and approved revenue policy. We flag contracts that fall outside it for your decision.",
    service: "bookkeeping", tool: "profitability-calculator",
  },
  "marketing-agency-accounting": {
    question: "Which retainers are paying for the work?",
    records: "We map your project codes to retainers, media platform invoices, freelancer bills and staff time. Client-funded advertising goes into a separate review so the account manager can check who owes each cost.",
    example: "A campaign brings in 8,000 in fees and uses 2,500 in freelancers and 3,000 in staff time. That leaves 2,500 before shared overhead. If the agency also advances 900 for media, the team checks the agreement and reimbursement status before closing the job.",
    report: "Get a client margin report, unbilled expenses list and aged invoice summary. Compare campaign costs against agreed budgets and identify invoices to chase before the next media payment.",
    practice: "Share the agency’s job codes and rules for recharged spend. We return unmapped platform transactions for approval by your team.",
    service: "business-advisory", tool: "profitability-calculator",
  },
  "startup-accounting": {
    question: "How much time does the current cash balance buy?",
    records: "Start with bank accounts, founder-paid expenses, payroll summaries and funding records. We separate operating receipts and payments from financing, flag personal transactions and agree opening balances for each entity.",
    example: "A startup with 60,000 available spends 18,000 and collects 8,000 per month. At a constant net outflow of 10,000 it has six months of runway. An upfront annual renewal of 12,000 next month reduces that cushion by more than a month.",
    report: "Review a monthly cash bridge, upcoming commitments and a list of missing receipts. If you plan a hire, we can compare the timing of payroll with expected collections and update the cash forecast.",
    practice: "For a new entity, we prepare a schedule of founder transactions and supporting records. Your firm confirms how to classify unresolved funding items.",
    service: "bookkeeping", tool: "bookkeeping-cost-estimator",
  },
  "professional-services-accounting": {
    question: "Where is completed work waiting for payment?",
    records: "We connect approved timesheets and milestones to engagement budgets, draft bills and collections. Hourly work, fixed fees and retainers are tracked separately so each project follows its own billing terms.",
    example: "A consultancy records 80 hours. Of these, 12 await partner approval and 50 have been invoiced. The remaining 18 approved hours go on the billing review list. If the job has a fee cap, the engagement lead checks it before another invoice is raised.",
    report: "See work awaiting approval, approved work awaiting billing and overdue invoices by engagement. We reconcile receipts against specific invoices and identify unapplied payments for follow-up.",
    practice: "Set the billing cut-off for each partner. We can prepare the work-in-progress reconciliation and leave write-offs and fee changes for partner approval.",
    service: "bookkeeping", tool: "outsourcing-capacity-calculator",
  },
};

export default function IndustryDetail() {
  const { sector } = useParams();
  const page = sectors.find(item => item.path === "/industries/" + sector);
  if (!page || !sector) return <NotFound />;
  const info = workflows[sector as keyof typeof workflows];
  const tool = tools.find(item => item.path === "/tools/" + info.tool);
  return <div className="services-hub-page">
    <Navbar />
    <main>
      <header className="services-hub-hero"><div className="services-hub-container">
        <Breadcrumbs items={[{label: "Industries", path: "/industries"}, {label: page.name}]} />
        <p className="service-section-badge">Remote accounting support</p>
        <h1>{page.name}</h1><p>{page.description}</p>
      </div></header>
      <section className="worked-example handover-example">
        <h2>{info.question}</h2><p>{info.records}</p>
        <h3>Worked example</h3><p>{info.example}</p>
        <h3>What your business receives</h3><p>{info.report}</p>
        <h3>For accounting firms</h3><p>{info.practice}</p>
        <h3>Plan your first handover</h3>
        <p>Tell us your country, reporting currency, software and next deadline. We’ll confirm local requirements and who will sign off. Keep client records out of the enquiry form.</p>
        <p><Link to={"/quote?service=" + info.service}>Request a business quote</Link> or <Link to="/quote?audience=firm&service=outsourcing">discuss white-label support</Link>.</p>
      </section>
      <section className="specialist-links related-services">
        <h2>Next steps</h2>
        <div className="related-services-grid">
          <Link to={"/services/" + info.service}>{info.service === "bookkeeping" ? "Managed bookkeeping" : "Business advisory"}<ArrowRight /></Link>
          <Link to="/solutions/outsource-workload">Accounting firm outsourcing<ArrowRight /></Link>
          {tool && <Link to={tool.path}>{tool.name}<ArrowRight /></Link>}
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
