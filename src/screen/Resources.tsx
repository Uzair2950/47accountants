import { Download } from "lucide-react";
import Breadcrumbs from "../component/common/Breadcrumbs";
import Footer from "../component/common/Footer";
import NavBar from "../component/common/Navbar";
import Link from "../component/common/PageLink";
import "../css/services/service-page.css";

const templates = [
  {file: "monthly-close", title: "Monthly close checklist", description: "Assign eight review steps and record missing evidence for each reporting period.", guide: "catch-up-bookkeeping-six-months", label: "Plan a catch-up"},
  {file: "practice-review", title: "Client file handover", description: "Set a deadline and track the work your practice needs to complete before sign-off.", guide: "year-end-accounts-outsourcing-checklist", label: "Prepare for year-end"},
  {file: "payout-check", title: "Payout reconciliation", description: "Compare a settlement with the bank deposit, including refunds, fees and reserves. Calculate totals manually.", guide: "amazon-settlement-reserve-reconciliation", label: "Reconcile reserves"},
];

const reports = [
  {
    file: "monthly-management", title: "Monthly management report",
    description: "Revenue rose by 10%, but operating profit fell. Compare two months of project costs and see what the owner should check next.",
    path: "/services/bookkeeping", label: "Monthly bookkeeping",
  },
  {
    file: "store-payout", title: "Store payout reconciliation",
    description: "Follow €4,800 of payments through refunds and fees to a €4,450 deposit. Check the evidence for each amount.",
    path: "/services/shopify-accounting", label: "Shopify accounting",
  },
  {
    file: "practice-handover", title: "Practice handover report",
    description: "Review a batch of 12 client files. See which nine can move forward and who needs to resolve the other three.",
    path: "/services/outsourced-bookkeeping-for-accounting-firms", label: "Bookkeeping for firms",
  },
];

export default function Resources() {
  return (
    <div className="services-hub-page">
      <NavBar />
      <main>
        <header className="services-hub-hero">
          <div className="services-hub-container">
            <Breadcrumbs items={[{ label: "Resources" }]} />
            <p className="service-section-badge">For businesses and accounting firms</p>
            <h1>Sample accounting reports</h1>
            <p>See how to read a monthly report, check a payout or review outsourced files. Each one-page PDF uses fictional figures. Download any sample without signing up.</p>
          </div>
        </header>
        <section className="specialist-links related-services" aria-label="Download sample reports">
          <div className="related-services-grid">
            {reports.map(report => (
              <article key={report.file} className="report-card">
                <a href={`/samples/${report.file}.pdf`} download>
                  <span>{report.title}</span><Download size={19} aria-hidden="true" />
                  <small>{report.description}</small>
                  <span>Download PDF</span>
                </a>
                <Link to={report.path}>{report.label} →</Link>
              </article>
            ))}
          </div>
        </section>
        <section className="specialist-links related-services" aria-label="Editable templates">
          <h2>Fillable accounting templates</h2>
          <p>Download a blank PDF, fill it in with a PDF reader and save a local copy. Use reference numbers in place of personal details.</p>
          <div className="related-services-grid">
            {templates.map(item => (
              <article key={item.file} id={item.file} className="report-card">
                <a href={"/samples/" + item.file + ".pdf"} download>
                  <span>{item.title}</span><Download size={19} aria-hidden="true" />
                  <small>{item.description}</small>
                  <span>Download fillable PDF</span>
                </a>
                <Link to={"/blog/" + item.guide}>{item.label} →</Link>
              </article>
            ))}
          </div>
        </section>
        <section className="specialist-links related-services">
          <h2>Plan with your own figures</h2>
          <p><Link className="service-secondary-btn" to="/tools">Explore accounting calculators</Link></p>
        </section>
        <aside className="worked-example handover-example">
          <h2>What would you like to see each month?</h2>
          <p>Share your software, reporting currency and deadline. We’ll confirm which reports fit your business or practice.</p>
          <p><Link to="/quote">Get a custom quote</Link> or <Link to="/contact#booking-section">book a consultation</Link>.</p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
