import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import OptimizedImage from "../common/OptimizedImage";
import sarahPortrait from "../../assets/image/illustrations/sarah.webp";
import jamesPortrait from "../../assets/image/illustrations/james.webp";
import emilyPortrait from "../../assets/image/illustrations/emily.webp";
import michaelPortrait from "../../assets/image/illustrations/michael.webp";
import priyaPortrait from "../../assets/image/illustrations/priya.webp";
import "../../css/home/testimonials.css";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  text: string;
  metric: string;
  accentBg: string;
  accentText: string;
}

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Director",
      company: "TechFlow Solutions Ltd",
      image: sarahPortrait,
      text: "Switching to 47 Accountants was the best business decision I made. Our accounts are always done on time, and they’ve already saved us over £18,000 in tax through smart planning. Couldn’t be happier.",
      metric: "£18K tax saved",
      accentBg: "var(--color-gold-soft)",
      accentText: "var(--color-gold-primary)",
    },
    {
      id: 2,
      name: "James Rodriguez",
      role: "Finance Director",
      company: "GrowthMetrics Ltd",
      image: jamesPortrait,
      text: "Our monthly management accounts are crystal clear. The 47 Accountants team takes the time to explain exactly where our money is going and what we can do to improve margins. Genuinely proactive advice.",
      metric: "23% margin improvement",
      accentBg: "var(--color-navy-soft)",
      accentText: "var(--color-navy-light)",
    },
    {
      id: 3,
      name: "Emily Chen",
      role: "Founder",
      company: "Nova Ventures",
      image: emilyPortrait,
      text: "As a business founder, I used to dread tax season. Now I don’t even think about it. 47 Accountants handles everything seamlessly—and they helped us structure our director salaries to save nearly £12,000 a year.",
      metric: "£12K saved per year",
      accentBg: "var(--color-red-soft)",
      accentText: "var(--color-red)",
    },
    {
      id: 4,
      name: "Michael Thompson",
      role: "Operations Manager",
      company: "Summit Consulting",
      image: michaelPortrait,
      text: "We never have to worry about HMRC deadlines or MTD submissions anymore. Every VAT return, payroll run, and tax filing is done accurately and on time. The compliance burden has completely lifted.",
      metric: "100% on-time filing",
      accentBg: "var(--color-navy-soft)",
      accentText: "var(--color-navy-light)",
    },
    {
      id: 5,
      name: "Priya Patel",
      role: "CFO",
      company: "Digital Dynamics",
      image: priyaPortrait,
      text: "We’ve worked with three different accountants over the years. 47 Accountants is by far the most responsive and knowledgeable. They feel like a genuine partner in our growth.",
      metric: "97% client retention",
      accentBg: "var(--color-gold-soft)",
      accentText: "var(--color-gold-primary)",
    },
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="testimonials-section">
      <div className="testimonials-background">
        <div className="testimonials-grid-pattern" />
        <motion.div
          className="testimonials-gradient-orb testimonials-orb-1"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="testimonials-gradient-orb testimonials-orb-2"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="testimonials-container" data-nosnippet="">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div className="testimonials-badge">
            <span className="testimonials-badge-dot" />
            <span className="testimonials-badge-text">
              Illustrative examples
            </span>
          </motion.div>

          <h2 className="testimonials-headline">
            What Working Together
            <span className="testimonials-gradient-text"> Could Look Like
            </span>
          </h2>

          <p className="testimonials-subheadline">
            These sample testimonials are fictional. The portraits are AI-generated and the figures are illustrative.
          </p>
        </motion.div>

        <div
          className="testimonials-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="testimonial-card"
              initial={{ opacity: 0, x: 80, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -80, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="testimonial-quote-icon">
                <Quote
                  size={32}
                  color="var(--color-gold-primary)"
                  strokeWidth={1.5}
                />
              </div>

              <strong className="testimonial-rating">Fictional example</strong>

              <p className="testimonial-text">"{activeTestimonial.text}"</p>

              <div className="testimonial-footer">
                <div className="testimonial-author-info">
                  <OptimizedImage
                    src={activeTestimonial.image}
                    alt=""
                    className="testimonial-author-image"
                    width={56}
                    height={56}
                  />
                  <div className="testimonial-author-details">
                    <div className="testimonial-author-name">
                      {activeTestimonial.name}
                    </div>
                    <div className="testimonial-author-role">
                      {activeTestimonial.role} at {activeTestimonial.company}
                    </div>
                  </div>
                </div>

                <motion.div
                  className="testimonial-metric-badge"
                  style={{
                    background: activeTestimonial.accentBg,
                    borderColor: activeTestimonial.accentText,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span
                    className="testimonial-metric-text"
                    style={{ color: activeTestimonial.accentText }}
                  >
                    {activeTestimonial.metric}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            className="testimonial-nav-button testimonial-nav-button-left"
            onClick={prevTestimonial}
            aria-label="Previous fictional example"
          >
            <ChevronLeft size={28} strokeWidth={2.5} />
          </button>

          <button
            className="testimonial-nav-button testimonial-nav-button-right"
            onClick={nextTestimonial}
            aria-label="Next fictional example"
          >
            <ChevronRight size={28} strokeWidth={2.5} />
          </button>

          <div className="testimonials-dots-container">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className="testimonial-dot"
                style={{
                  width: index === activeIndex ? "28px" : "10px",
                  background:
                    index === activeIndex
                      ? "var(--color-gold-primary)"
                      : "rgba(255, 255, 255, 0.2)",
                }}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to fictional example ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
