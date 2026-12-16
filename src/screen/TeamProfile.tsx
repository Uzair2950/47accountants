import { useParams } from "react-router-dom";
import { team } from "../data/team";
import { BLOG_SEO_ITEMS } from "../lib/seo";
import Link from "../component/common/PageLink";
import Navbar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Breadcrumbs from "../component/common/Breadcrumbs";
import NotFound from "./NotFound";
import "../css/legal/legal.css";
import "../css/about/profile.css";

const topics: Record<string, [string, string, string]> = {
  "muhammad-sheheryar-khan": ["Corporate reporting", "For a cross-border enquiry, identify the entities involved, their locations and the reporting period. Our team can then confirm which work requires a local adviser.", "/services/tax-compliance"],
  "khurram-iqbal": ["Digital records", "Changing invoicing software? Outline the systems that issue invoices, where payments arrive and which records reach the ledger.", "/services/bookkeeping"],
  "bilal-ahmed": ["International commerce", "For a store selling across borders, list your marketplaces, settlement currencies and payment providers so the team can map each sales channel.", "/services/ecommerce-accounting"],
  "mahmood-alam": ["Working with our practice", "To discuss outsourcing, share approximate file volumes, preferred software and the stages your own team will review.", "/solutions/outsource-workload"],
  "zeeshan-ghafoor": ["Year-end reporting", "For year-end preparation, outline the reporting date, current state of the books and outstanding schedules. Confirm who will approve the final accounts.", "/services/year-end-accounts-outsourcing"],
  "uzair-muhammad": ["Accounting technology", "For a systems enquiry, describe where transactions originate and how they reach your reporting software. Keep passwords and client data out of your message.", "/services/business-advisory"],
};

export default function TeamProfile() {
  const { memberId } = useParams();
  const member = team.find(person => person.id === memberId);
  if (!member) return <NotFound />;
  const articles = BLOG_SEO_ITEMS.filter(post => post.author === member.name);
  const [topic, prompt, path] = topics[member.id];
  return (
    <>
      <Navbar />
      <main className="legal-page">
        <article className="legal-container">
          <Breadcrumbs items={[{label:"About",path:"/about"},{label:member.name}]} />
          <header className="profile-intro legal-header">
            <img src={member.image} width="240" height="285" alt={member.name} />
            <div>
              <p className="legal-eyebrow">47 Accountants</p>
              <h1>{member.name}</h1>
              <p>{member.role}</p>
            </div>
          </header>
          <section>
            <h2>Articles by {member.name}</h2>
            {articles.map(post => (
              <div key={post.slug} className="profile-article">
                <Link to={"/blog/" + post.slug}>{post.title}</Link>
                <p>{post.description}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>{topic}</h2>
            <p>{prompt}</p>
            <p><Link to={path}>Explore related services</Link> · <Link to="/contact">Contact the team</Link> · <Link to="/about">Meet the team</Link></p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
