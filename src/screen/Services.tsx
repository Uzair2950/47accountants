import { specialistServices } from "../data/specialistServices";
import React from "react";
import { ArrowRight } from "lucide-react";
import Link from "../component/common/PageLink";
import Breadcrumbs from "../component/common/Breadcrumbs";
import Footer from "../component/common/Footer";
import NavBar from "../component/common/Navbar";
import ServicesOverview from "../component/home/ServicesOverview";
import "../css/services/service-page.css";

const Services: React.FC = () => {
  return (
    <div className="services-hub-page">
      <NavBar />
      <main>
        <header className="services-hub-hero">
          <div className="services-hub-container">
            <Breadcrumbs items={[{ label: "Services" }]} />
            <p className="service-section-badge">Accounting support that scales</p>
            <h1>Accounting, Tax and Finance Services</h1>
            <p>
              Choose focused support for day-to-day finance operations, statutory
              compliance, team administration and strategic decision-making.
            </p>
            <Link to="/quote" className="service-primary-btn">
              Get a custom quote <ArrowRight size={18} />
            </Link>
          </div>
        </header>
        <section className="specialist-links related-services" aria-labelledby="specialist-heading">
          <h2 id="specialist-heading">Bookkeeping by platform and sales channel</h2>
          <div className="related-services-grid">
            {Object.values(specialistServices).map(service => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                <span>{service.title}</span><ArrowRight size={17} aria-hidden="true" />
                <small>{service.shortDesc}</small>
              </Link>
            ))}
          </div>
        </section>
        <ServicesOverview />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
