import { team } from "../data/team";
import React, { useEffect } from "react";
import Link from "../component/common/PageLink";
import { useParams } from "react-router-dom";
import NavBar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Breadcrumbs from "../component/common/Breadcrumbs";
import OptimizedImage from "../component/common/OptimizedImage";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, CheckCircle2, Tag, ArrowRight, ShieldCheck } from "lucide-react";
import { ALL_BLOG_POSTS } from "../data/blogData";
import "../css/blog/blog-detail.css";

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  // Find article by slug or id
  const post = ALL_BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!post) {
    return (
      <>
        <NavBar />
        <main className="blog-detail-page" style={{ textAlign: "center", padding: "180px 20px" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2.5rem", color: "var(--text-primary)", marginBottom: "16px" }}>
              Article Not Found
            </h1>
            <p style={{ color: "var(--text-secondary)", marginBottom: "30px" }}>
              The global accounting article you are looking for might have been moved or updated.
            </p>
            <Link to="/blog" className="back-to-blogs-btn">
              <ArrowLeft size={16} />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const member = team.find(person => person.name === post.author.name);
  const relatedPosts = [
    ...ALL_BLOG_POSTS.filter(
      (item) => item.slug !== post.slug && item.category === post.category,
    ),
    ...ALL_BLOG_POSTS.filter(
      (item) => item.slug !== post.slug && item.category !== post.category,
    ),
  ].slice(0, 3);

  return (
    <>
      <NavBar />
      <main className="blog-detail-page">
        <article className="blog-detail-container">
          <Breadcrumbs
            items={[
              { label: "Insights", path: "/blog" },
              { label: post.title },
            ]}
          />
          {/* Navigation link back */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/blog" className="back-to-blogs-btn">
              <ArrowLeft size={16} />
              <span>Back to Articles</span>
            </Link>
          </motion.div>

          {/* Article Header */}
          <header className="blog-detail-header">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="blog-detail-category">{post.category}</span>
              <h1 className="blog-detail-title">{post.title}</h1>

              <div className="blog-detail-meta">
                <div className="author-detail-wrapper">
                  <OptimizedImage
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="author-detail-avatar"
                    width={96}
                    height={96}
                    priority
                  />
                  <div>
                    <Link to="/about" className="author-detail-name">
                      {post.author.name}
                    </Link>
                    {member && <Link to={"/team/" + member.id} className="author-detail-role">View author profile →</Link>}
                    <span className="author-detail-role">{post.author.role}</span>
                  </div>
                </div>

                <div className="blog-detail-stats">
                  <div className="blog-detail-stat-item">
                    <Calendar size={16} style={{ color: "var(--color-gold-primary)" }} />
                    <time dateTime={post.publishedAt}>{post.date}</time>
                  </div>
                  <div className="blog-detail-stat-item">
                    <Clock size={16} style={{ color: "var(--color-gold-primary)" }} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </header>

          {/* Featured Header Image */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="blog-detail-hero-img-wrapper"
          >
            <OptimizedImage
              src={post.image}
              alt={post.title}
              className="blog-detail-hero-img"
              width={1200}
              height={720}
              sizes="(max-width: 980px) 100vw, 920px"
              priority
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80&fm=jpg&fit=crop";
              }}
            />
          </motion.div>

          {/* Article Content */}
          <div className="blog-article-content">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="blog-intro-lead">{post.intro}</p>

              {post.sections.map((section, idx) => (
                <div key={idx} className="blog-section-block">
                  <h2 className="blog-section-heading">{section.heading}</h2>
                  <p className="blog-section-body">{section.body}</p>
                </div>
              ))}

              {post.service && (
                <div className="blog-section-block">
                  <h2 className="blog-section-heading">Put this into practice</h2>
                  <p className="blog-section-body">The figures here are illustrative. <Link to={"/resources#" + post.template}>Download the fillable template</Link> or <Link to={post.service === "outsource-workload" ? "/solutions/outsource-workload" : "/services/" + post.service}>explore the related service</Link>. <Link to="/editorial-policy">Editorial policy</Link></p>
                </div>
              )}
              {/* Key Takeaways Box */}
              <div className="key-takeaways-box">
                <div className="key-takeaways-header">
                  <ShieldCheck size={24} />
                  <span>Key Takeaways for Global Businesses</span>
                </div>
                <ul className="key-takeaways-list">
                  {post.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="key-takeaway-item">
                      <CheckCircle2 className="takeaway-check-icon" size={20} />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {post.category === "Practice Outsourcing" && (
                <Link to="/solutions/outsource-workload">Explore white-label accounting support</Link>
              )}
              {post.category === "Managed Bookkeeping" && (
                <Link to="/services/bookkeeping">Explore managed bookkeeping services</Link>
              )}

              {post.category === "Practice Outsourcing" && <p>Compare <Link to="/services/outsourced-bookkeeping-for-accounting-firms">monthly file preparation</Link> and <Link to="/services/year-end-accounts-outsourcing">year-end working papers</Link>.</p>}
              {post.category === "Managed Bookkeeping" && <p>Behind on your books? Review the <Link to="/services/catch-up-bookkeeping">cleanup process</Link> and <Link to="/resources">sample reports</Link>.</p>}
              {post.category === "VAT & GST" && <p>See how we reconcile <Link to="/services/shopify-accounting">Shopify orders</Link> and <Link to="/services/amazon-seller-accounting">Amazon reserves</Link>.</p>}
              {/* Keywords / SEO Tags */}
              <div className="blog-footer-tags-wrapper">
                <Tag size={16} style={{ color: "var(--color-gold-primary)" }} />
                {post.keywords.map((kw, idx) => (
                  <span key={idx} className="blog-tag-pill">
                    #{kw}
                  </span>
                ))}
              </div>

              <aside className="related-articles" aria-labelledby="related-articles-title">
                <h2 id="related-articles-title">Related Insights</h2>
                <div className="related-articles-grid">
                  {relatedPosts.map((item) => (
                    <Link key={item.slug} to={`/blog/${item.slug}`}>
                      <span>{item.category}</span>
                      <strong>{item.title}</strong>
                      <small>Read article <ArrowRight size={14} /></small>
                    </Link>
                  ))}
                </div>
              </aside>

              {/* Consultation Call to Action */}
              <div className="blog-consultation-cta">
                <h3>Need Strategic Global Tax or Outsourcing Guidance?</h3>
                <p>
                  Tell us about your business or accounting practice. We can discuss the work, relevant jurisdictions and fees with you.
                </p>
                <Link to="/contact" className="blog-cta-button">
                  <span>Book Free Consultation</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default BlogDetail;
