import RelatedGuide from "../component/common/RelatedGuide";
import React, { useState, useEffect } from "react";
import Link from "../component/common/PageLink";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  HelpCircle,
  Plus,
  Minus,
  ChevronDown,
  Layers,
} from "lucide-react";
import NavBar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Breadcrumbs from "../component/common/Breadcrumbs";
import CollaborationCTA from "../component/collaboration/CollaborationCTA";
import OptimizedImage from "../component/common/OptimizedImage";
import { engagementData } from "../data/engagementData";
import "../css/solutions/solutions-page.css";
import "../css/services/service-page.css";

const WorkloadOutsourcingPage: React.FC = () => {
  const data = engagementData["outsource-workload"];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const answerVariants: Variants = {
    initial: { height: 0, opacity: 0 },
    animate: {
      height: "auto",
      opacity: 1,
      transition: {
        height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.3, delay: 0.1 },
      },
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: {
        height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.2 },
      },
    },
  };

  return (
    <div className="solutions-page">
      <NavBar />
      <div className="page-breadcrumb-container">
        <Breadcrumbs
          items={[
            { label: "Solutions" },
            { label: "White-Label Accounting" },
          ]}
        />
      </div>

      {/* ---------------- Hero Section ---------------- */}
      <section className="solutions-hero-section">
        <div className="solutions-hero-bg-orb" />
        <div className="solutions-hero-bg-orb-2" />

        <div className="solutions-hero-container">
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="solutions-badge">
              <Layers size={16} />
              <span>{data.badge}</span>
            </div>

            <h1 className="solutions-hero-title">
              White-Label Accounting{" "}
              <span className="solutions-gradient-text">for Accounting Firms</span>
            </h1>

            <p className="solutions-hero-subtitle">{data.subtitle}</p>

            <p className="solutions-hero-desc">{data.heroDesc}</p>

            <div className="solutions-hero-actions">
              <Link to="/quote?audience=firm&service=outsourcing" className="service-primary-btn">
                <span>Get a Practice Quote</span>
                <ArrowRight size={18} />
              </Link>
              <a href="#delegation-scope" className="service-secondary-btn">
                <span>Explore the Work</span>
                <ChevronDown size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="solutions-hero-image-wrapper"
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <OptimizedImage
              src={data.heroImage}
              alt={data.title}
              className="solutions-hero-image"
              width={1200}
              height={800}
              sizes="(max-width: 900px) 100vw, 44vw"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* ---------------- Metrics Section ---------------- */}
      <section className="solutions-metrics-section">
        <div className="solutions-metrics-container">
          {data.metrics.map((metric, index) => (
            <motion.div
              key={index}
              className="metric-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-desc">{metric.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- Value Pillars Section ---------------- */}
      <section id="why-outsource" className="solutions-section-padding">
        <div className="solutions-section-container">
          <motion.div
            className="service-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="service-section-badge">Practice Capacity Extension</span>
            <h2 className="service-section-title">How we work with your practice</h2>
            <p className="service-section-subtitle">
              Agree responsibilities, communication channels and review steps for each client file.
            </p>
          </motion.div>

          <div className="solutions-pillars-grid">
            {data.pillars.map((pillar, index) => (
              <motion.div
                key={index}
                className="solutions-pillar-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="solutions-pillar-icon">
                  <pillar.icon size={26} />
                </div>
                <div>
                  <h3 className="solutions-pillar-title">{pillar.title}</h3>
                  <p className="solutions-pillar-desc">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Capabilities Section ---------------- */}
      <section id="delegation-scope" className="solutions-section-padding capabilities-section">
        <div className="solutions-section-container">
          <motion.div
            className="service-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="service-section-badge">Workload Delegation Scope</span>
            <h2 className="service-section-title">Tasks You Can Outsource to 47 Accountants</h2>
            <p className="service-section-subtitle">
              From seasonal tax preparation to historic catch-up bookkeeping and statutory audit workpapers.
            </p>
          </motion.div>

          <div className="capabilities-grid">
            {data.capabilities?.map((item, index) => (
              <motion.div
                key={index}
                className="capability-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <CheckCircle2 size={20} className="capability-icon" />
                <span className="capability-text">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="worked-example handover-example">
        <span className="service-section-badge">Sample handover</span>
        <h2>What your reviewer receives at month-end</h2>
        <p>Imagine a retailer with two bank accounts and a missing invoice. Here’s how a white-label bookkeeping handover could work.</p>
        <h3>01 · Your practice sets the scope</h3>
        <p>You share the reporting period, deadline, time zone and review checklist. We agree access for each preparer and whether the file is in <Link to="/services/xero-bookkeeping">Xero</Link> or <Link to="/services/quickbooks-bookkeeping">QuickBooks Online</Link>.</p>
        <h3>02 · We prepare the file</h3>
        <p>We return both reconciliations, a draft trial balance and a query log. The missing invoice is flagged with the transaction date, supplier and amount for your team to resolve.</p>
        <h3>03 · You retain final approval</h3>
        <p>Your reviewer handles the client question. We update the file once evidence arrives. Your firm controls final sign-off, filing and communication with the client.</p>
      </section>

      {/* ---------------- 4-Step Delegation Workflow ---------------- */}
      <section className="solutions-section-padding">
        <div className="solutions-section-container">
          <motion.div
            className="service-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="service-section-badge">White-Label Workflow</span>
            <h2 className="service-section-title">How Workload Delegation Works</h2>
            <p className="service-section-subtitle">
              A structured 4-step workflow designed to deliver review-ready client accounting packs under your brand.
            </p>
          </motion.div>

          <div className="process-timeline">
            {data.process.map((step, index) => (
              <motion.div
                key={index}
                className="process-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="process-step-num">{step.step}</div>
                <h3 className="process-card-title">{step.title}</h3>
                <p className="process-card-desc">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ Accordion Section ---------------- */}
      <section className="solutions-section-padding">
        <div className="solutions-section-container">
          <motion.div
            className="service-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="service-hero-badge" style={{ marginBottom: "16px" }}>
              <HelpCircle size={16} color="var(--color-gold-primary)" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="service-section-title">Questions About Workload Delegation</h2>
            <p className="service-section-subtitle">
              Everything you need to know about white-label confidentiality, data security, and practice capacity extension.
            </p>
          </motion.div>

          <div className="faq-questions-container" style={{ maxWidth: "900px", margin: "0 auto" }}>
            {data.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <motion.div
                  key={index}
                  className="faq-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <button
                    className="faq-question-button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question-text">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="faq-icon-wrapper"
                    >
                      {isOpen ? (
                        <Minus size={20} strokeWidth={2.5} />
                      ) : (
                        <Plus size={20} strokeWidth={2.5} />
                      )}
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        variants={answerVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="faq-answer-wrapper"
                      >
                        <motion.div
                          className="faq-answer-content"
                          initial={{ y: -10 }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          <div className="faq-answer-border" />
                          <p className="faq-answer-text">{faq.answer}</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <p className="related-guide">Compare <Link to="/services/outsourced-bookkeeping-for-accounting-firms">recurring bookkeeping for your practice</Link> with <Link to="/services/year-end-accounts-outsourcing">year-end accounts preparation</Link>.</p>
          <RelatedGuide service="outsource-workload" />

          {/* ---------------- CTA Banner ---------------- */}
          <motion.div
            className="service-cta-banner"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="service-cta-title">Ready to Outsource Your Accounting Workload?</h2>
            <p className="service-cta-desc">
              Tell us about your workload, preferred software and review deadlines for a custom quote.
            </p>
            <Link to="/contact" className="service-primary-btn" style={{ padding: "16px 36px", fontSize: "1.05rem" }}>
              <PhoneCall size={20} />
              <span>Discuss Practice Outsourcing</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <CollaborationCTA />

      <Footer />
    </div>
  );
};

export default WorkloadOutsourcingPage;
