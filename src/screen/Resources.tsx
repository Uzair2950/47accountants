import { Download } from "lucide-react";
import Breadcrumbs from "../component/common/Breadcrumbs";
import Footer from "../component/common/Footer";
import NavBar from "../component/common/Navbar";
import Link from "../component/common/PageLink";
import "../css/services/service-page.css";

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
