import { guides } from "../../data/guides";
import { BLOG_SEO_ITEMS } from "../../lib/seo";
import Link from "./PageLink";

const topics: Record<string, string> = {
  "xero-bookkeeping": "Managed Bookkeeping",
  "quickbooks-bookkeeping": "Managed Bookkeeping",
  "ecommerce-accounting": "VAT & GST",
  "outsourced-bookkeeping-for-accounting-firms": "Practice Outsourcing",
  "year-end-accounts-outsourcing": "Practice Outsourcing",
  "shopify-accounting": "VAT & GST",
  "amazon-seller-accounting": "VAT & GST",
  "catch-up-bookkeeping": "Managed Bookkeeping",
  bookkeeping: "Managed Bookkeeping",
  "tax-compliance": "Corporate Tax",
  "business-advisory": "Audit & Advisory",
  "vat-services": "VAT & GST",
  "outsource-workload": "Practice Outsourcing",
  "for-businesses": "Managed Bookkeeping",
};

export default function RelatedGuide({ service }: { service: string }) {
  const guide = BLOG_SEO_ITEMS.find(post => post.category === topics[service]);
  if (!guide) return null;
  return (
    <aside className="related-guide">
      Related reading · <Link to={`/blog/${guide.slug}`}>{guide.title}</Link>
      {guides.filter(item => item.service === service).map(item => (
        <p key={item.slug}><Link to={"/blog/" + item.slug}>{item.title}</Link></p>
      ))}
      <p><Link to="/resources">View sample reports and handovers</Link></p>
    </aside>
  );
}
