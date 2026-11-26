import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { ArrowRight, CheckCircle, Zap, Shield, LucideIcon } from "lucide-react";
import DeferredCaptcha from "../common/DeferredCaptcha";
import type { HCaptchaInstance } from "../common/Web3FormsCaptcha";
import { submitWeb3Form } from "../../lib/web3forms";
import { trackConversion } from "../../lib/analytics";
import "../../css/home/cta.css";

interface CTAFeature {
  icon: LucideIcon;
  text: string;
}

/*
interface CTAStat {
  value: string;
  label: string;
}
*/

const CTASection: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const captchaRef = useRef<HCaptchaInstance>(null);
  const [formStatus, setFormStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const submitConsultation = async (captchaToken: string): Promise<void> => {
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      await submitWeb3Form({
        email,
        subject: "Free consultation request from 47 Accountants website",
        from_name: "47 Accountants Website",
        request_type: "Consultation request",
        botcheck: "",
        "h-captcha-response": captchaToken,
      });

      setEmail("");
      setShowCaptcha(false);
      trackConversion("consultation_request");
      setFormStatus({
        type: "success",
        message: "Thank you. Your consultation request has been received.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message:
          "We could not send your request. Please try again or email info@47accountants.com.",
      });
    } finally {
      setIsSubmitting(false);
      captchaRef.current?.resetCaptcha();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setFormStatus(null);
    setShowCaptcha(true);
  };

  const handleCaptchaToken = (token: string): void => {
    if (token && !isSubmitting) void submitConsultation(token);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const features: CTAFeature[] = [
    { icon: Zap, text: "Free consultation" },
    { icon: CheckCircle, text: "ACCA qualified" },
    { icon: Shield, text: "Fixed monthly fees" },
  ];

  /* Deferred until supporting evidence is available.
  const stats: CTAStat[] = [
    { value: "1,200+", label: "Clients" },
    { value: "100%", label: "On-Time Filing" },
    { value: "24/7", label: "Support" },
    { value: "97%", label: "Retention" },
  ];
  */

  return (
    <section className="cta-section">
      <div className="cta-background">
        <div className="cta-grid-pattern" />
        <motion.div
          className="cta-gradient-orb cta-orb-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="cta-gradient-orb cta-orb-2"
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.35, 0.15] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="cta-content-wrapper">
        <motion.div
          className="cta-main-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="cta-badge">
            <span className="cta-badge-icon">✨</span>
            <span className="cta-badge-text">Expert Global Accountants</span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="cta-headline">
            Ready to Get Your Finances
            <span className="cta-gradient-text"> Properly Sorted?</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="cta-subheadline">
            Join global businesses who trust 47 Accountants with their
            accounting, tax compliance, and financial planning. Book your free
            consultation today.
          </motion.p>

          <motion.form
            variants={itemVariants}
            className="cta-form"
            onSubmit={handleSubmit}
          >
            <div className="cta-input-wrapper">
              <input
                type="email"
                name="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                className="cta-input"
                required
                disabled={isSubmitting}
                autoComplete="email"
              />
              <motion.button
                type="submit"
                className="cta-submit-button"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                <span className="cta-button-text">
                  {isSubmitting ? "Processing..." : "Book Free Consultation"}
                </span>
                <ArrowRight size={20} />
              </motion.button>
            </div>
            <DeferredCaptcha
              visible={showCaptcha}
              captchaRef={captchaRef}
              onTokenChange={handleCaptchaToken}
            />
            <p className="cta-form-note">
              Free consultation • No obligation • ACCA qualified accountants
            </p>
            <p className="form-privacy-note">
              By submitting, you agree that we may use your details to respond
              as described in our <Link to="/privacy">Privacy Policy</Link>.
            </p>
            {formStatus && (
              <p
                className={`cta-form-status cta-form-status-${formStatus.type}`}
                role={formStatus.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {formStatus.message}
              </p>
            )}
          </motion.form>

          <motion.div variants={itemVariants} className="cta-features">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="cta-feature-badge"
                whileHover={{ scale: 1.05, y: -3 }}
              >
                <feature.icon size={18} className="cta-feature-icon" />
                <span className="cta-feature-text">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Deferred until client, filing, support and retention evidence is available.
          <motion.div variants={itemVariants} className="cta-stats">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="cta-stat-item"
                whileHover={{ scale: 1.1 }}
              >
                <div className="cta-stat-value">{stat.value}</div>
                <div className="cta-stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="cta-trust">
            <div className="cta-trust-item">
              <div className="cta-trust-icon">🏆</div>
              <div className="cta-trust-text">SOC 2 Certified</div>
            </div>
            <div className="cta-trust-item">
              <div className="cta-trust-icon">🛡️</div>
              <div className="cta-trust-text">GDPR Compliant</div>
            </div>
            <div className="cta-trust-item">
              <div className="cta-trust-icon">⭐</div>
              <div className="cta-trust-text">4.9/5 Rating</div>
            </div>
          </motion.div>
          */}
        </motion.div>
      </div>

      {/* Floating particles */}
      <div className="cta-particles">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="cta-particle"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              bottom: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default CTASection;
