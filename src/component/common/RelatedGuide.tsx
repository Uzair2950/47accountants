import { BLOG_SEO_ITEMS } from "../../lib/seo";
import Link from "./PageLink";

const topics: Record<string, string> = {
  "xero-bookkeeping": "Managed Bookkeeping",
  "quickbooks-bookkeeping": "Managed Bookkeeping",
  "ecommerce-accounting": "VAT & GST",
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
    </aside>
  );
}
