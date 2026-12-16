import { useLocation } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import Link from "../common/PageLink";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Calendar, Send } from "lucide-react";
import DeferredCaptcha from "../common/DeferredCaptcha";
import type { HCaptchaInstance } from "../common/Web3FormsCaptcha";
import { submitWeb3Form } from "../../lib/web3forms";
import { trackConversion } from "../../lib/analytics";
import CalendlyWidget from "./CalendlyWidget";
import "../../css/contact/contact-form.css";

const ContactFormSection: React.FC = () => {
  const location = useLocation();
  const card = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"calendly" | "message">("message");

  function showTab(tab: "calendly" | "message") {
    setActiveTab(tab);
    card.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  useEffect(() => {
    if (location.hash === "#booking-section") showTab("calendly");
  }, [location]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const captchaRef = useRef<HCaptchaInstance>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitMessage = async (captchaToken: string) => {
    setIsSubmitting(true);
    setResultMsg(null);

    try {
      await submitWeb3Form({
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: formData.subject,
        message: formData.message,
        from_name: "47 Accountants Website",
        request_type: "General contact enquiry",
        botcheck: "",
        "h-captcha-response": captchaToken,
      });

      setIsSuccess(true);
      setShowCaptcha(false);
      trackConversion("contact_message");
      setResultMsg("Thank you! Your message has been sent successfully. We will get back to you shortly.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    } catch {
      setIsSuccess(false);
      setResultMsg("An error occurred while sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
      captchaRef.current?.resetCaptcha();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResultMsg(null);
    setShowCaptcha(true);
  };

  const handleCaptchaToken = (token: string) => {
    if (token && !isSubmitting) void submitMessage(token);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description:
        "Send us your enquiry anytime and our team will follow up.",
      detail: "info@47accountants.com",
      accentBg: "var(--color-navy-soft)",
      accentColor: "var(--contact-email)",
      action: () => showTab("message"),
    },
    {
      icon: Phone,
      title: "Call Us",
      description:
        "Speak directly with your accountant Monday to Friday, 9am–6pm GMT. No call centres.",
      detail: "+44 7462229006",
      accentBg: "var(--color-gold-soft)",
      accentColor: "var(--color-gold-primary)",
      action: null,
    },
    {
      icon: MessageCircle,
      title: "Book a Meeting",
      description:
        "Schedule a free 30-minute consultation with our team at your convenience.",
      detail: "Click to Schedule →",
      accentBg: "var(--color-red-soft)",
      accentColor: "var(--contact-meeting)",
      action: () => showTab("calendly"),
    },
  ];

  return (
    <section className="contact-form-section" id="booking-section">
      <div className="contact-form-container">
        <div className="contact-info-card">
          <h2 className="contact-info-title">Get in Touch</h2>
          <p className="contact-info-desc">
            We are here to answer your questions and assist with your business tax and accounting needs.
          </p>

          <div className="contact-info-list">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="contact-item"
                role={info.action ? "button" : undefined}
                tabIndex={info.action ? 0 : undefined}
                onKeyDown={event => {
                  if (info.action && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    info.action();
                  }
                }}
                onClick={info.action ?? undefined}
                style={{ cursor: info.action ? "pointer" : "default" }}
              >
                <div
                  className="contact-item-icon"
                  style={{
                    background: info.accentBg,
                    color: info.accentColor,
                    borderColor: info.accentColor,
                  }}
                >
                  <info.icon size={22} strokeWidth={2} />
                </div>
                <div className="contact-item-details">
                  <h4>{info.title}</h4>
                  <p>{info.description}</p>
                  {info.title === "Call Us" ? (
                    <a
                      href="https://wa.me/447462229006"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 700, color: info.accentColor, marginTop: "4px", display: "inline-block", textDecoration: "none" }}
                    >
                      {info.detail} (WhatsApp)
                    </a>
                  ) : (
                    <p style={{ fontWeight: 700, color: info.accentColor, marginTop: "4px" }}>
                      {info.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-card" ref={card}>
          <div
            className="contact-tabs"
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "24px",
              background: "var(--bg-main)",
              padding: "6px",
              borderRadius: "14px",
              border: "1px solid var(--border-gold)",
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("calendly")}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: "10px",
                border: "none",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.3s ease",
                background: activeTab === "calendly" ? "var(--gradient-gold)" : "transparent",
                color: activeTab === "calendly" ? "#000000" : "var(--text-secondary)",
                boxShadow: activeTab === "calendly" ? "var(--shadow-gold)" : "none",
              }}
            >
              <Calendar size={18} />
              <span>Book via Calendly</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("message")}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: "10px",
                border: "none",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.3s ease",
                background: activeTab === "message" ? "var(--gradient-gold)" : "transparent",
                color: activeTab === "message" ? "#000000" : "var(--text-secondary)",
                boxShadow: activeTab === "message" ? "var(--shadow-gold)" : "none",
              }}
            >
              <Send size={18} />
              <span>Send Us a Message</span>
            </button>
          </div>

          {activeTab === "calendly" ? (
            <div>
              <h2 className="contact-info-title" style={{ marginBottom: "8px", fontSize: "1.5rem" }}>
                Select Date &amp; Time
              </h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "20px", fontSize: "0.95rem" }}>
                Choose a time that suits you for a free 30-minute consultation with our qualified accounting team.
              </p>
              <CalendlyWidget />
            </div>
          ) : (
            <div>
              <h2 className="contact-info-title" style={{ marginBottom: "20px" }}>
                Send Us a Message
              </h2>
              
              {resultMsg && (
                <div
                  role={isSuccess ? "status" : "alert"}
                  aria-live="polite"
                  style={{
                    padding: "14px 18px",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    background: isSuccess ? "rgba(34, 197, 94, 0.15)" : "rgba(239, 68, 68, 0.15)",
                    border: `1px solid ${isSuccess ? "#22c55e" : "#ef4444"}`,
                    color: isSuccess ? "#22c55e" : "#ef4444",
                  }}
                >
                  {resultMsg}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">First &amp; Last Name</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <input
                      type="text"
                      name="firstName"
                      className="form-input"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First Name"
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      className="form-input"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    name="subject"
                    className="form-select"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="Bookkeeping Services">Bookkeeping Services</option>
                    <option value="Tax & Compliance">Tax &amp; Compliance</option>
                    <option value="VAT Services">VAT Services</option>
                    <option value="Payroll & Pensions">Payroll &amp; Pensions</option>
                    <option value="Business Advisory">Business Advisory</option>
                    <option value="Other Enquiry">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-textarea"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help your business?"
                    required
                  />
                </div>

                <DeferredCaptcha
                  visible={showCaptcha}
                  captchaRef={captchaRef}
                  onTokenChange={handleCaptchaToken}
                />

                <p className="form-privacy-note">
                  By submitting, you agree that we may process your details to
                  answer your enquiry. See our <Link to="/privacy">Privacy Policy</Link>.
                </p>

                <motion.button
                  type="submit"
                  className="form-submit-btn"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </motion.button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
