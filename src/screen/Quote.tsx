import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Briefcase, Building2, CheckCircle2 } from "lucide-react";
import Navbar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Link from "../component/common/PageLink";
import DeferredCaptcha from "../component/common/DeferredCaptcha";
import type { HCaptchaInstance } from "../component/common/Web3FormsCaptcha";
import { SERVICE_SEO_ITEMS } from "../lib/seo";
import { submitWeb3Form } from "../lib/web3forms";
import { trackConversion, trackJourney } from "../lib/analytics";
import "../css/contact/contact-form.css";
import "../css/contact/quote.css";

const services = [
  ...SERVICE_SEO_ITEMS,
  { slug: "outsourcing", title: "White-label accounting" },
  { slug: "other", title: "Multiple services or unsure" },
];
const practiceServices = new Set(["outsourcing", "outsourced-bookkeeping-for-accounting-firms", "year-end-accounts-outsourcing"]);
const platforms = ["Xero", "QuickBooks Online", "Sage", "Spreadsheets", "Other or multiple", "Not set up yet"];

export default function Quote() {
  const { search } = useLocation();
  return <QuoteRequest key={search} search={search} />;
}

function QuoteRequest({ search }: { search: string }) {
  const [firm, setFirm] = useState(false);
  const [service, setService] = useState("");
  const [software, setSoftware] = useState("");
  const [method, setMethod] = useState("Email");
  const [pending, setPending] = useState<Record<string, string> | null>(null);
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "failed">("ready");
  const captcha = useRef<HCaptchaInstance>(null);
  const sending = useRef(false);
  const started = useRef(false);
  function startQuote(isFirm: boolean) {
    if (started.current) return;
    started.current = true;
    trackJourney("quote_start", isFirm ? "firm" : "business");
  }
  const feedback = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const slug = services.find(item => item.slug === params.get("service"))?.slug ?? "";
    setFirm(params.get("audience") === "firm" || practiceServices.has(slug));
    setService(slug);
    setSoftware(slug === "xero-bookkeeping" ? "Xero" : slug === "quickbooks-bookkeeping" ? "QuickBooks Online" : "");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [search]);

  useEffect(() => {
    if (pending || status === "sent" || status === "failed") {
      feedback.current?.scrollIntoView({ block: "center" });
      if (!pending) feedback.current?.focus({ preventScroll: true });
    }
  }, [pending, status]);

  function requestQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || sending.current) return;
    const fields: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => { fields[key] = String(value).trim(); });
    const selected = services.find(item => item.slug === service);
    if (!selected) return;
    fields.service = selected.title;
    fields.audience = firm ? "Accounting firm" : "Business";
    setStatus("ready");
    startQuote(firm);
    trackJourney("quote_verification", firm ? "firm" : "business");
    setPending(fields);
  }

  async function verify(token: string) {
    if (!pending || sending.current || !token) return;
    sending.current = true;
    setStatus("sending");
    try {
      await submitWeb3Form({
        ...pending,
        subject: "Custom quote request • " + pending.audience + " • " + pending.service,
        from_name: "47 Accountants Website",
        request_type: "Custom quote",
        botcheck: "",
        "h-captcha-response": token,
      });
    } catch {
      sending.current = false;
      setPending(null);
      trackJourney("quote_failed", firm ? "firm" : "business");
      setStatus("failed");
      return;
    }
    setPending(null);
    setStatus("sent");
    trackConversion("quote_request", { service_slug: service, audience_type: firm ? "firm" : "business" });
  }

  return (
    <>
      <Navbar />
      <main className="quote-page">
        <div className="quote-layout">
          <header>
            <span className="quote-label">Personalised accounting support</span>
            <h1>Get a <span>custom quote</span></h1>
            <p>Tell us about your workload. We’ll confirm what we can cover in your country and prepare a quote based on the work you need.</p>
            <ul>
              <li><CheckCircle2 /> Approximate volumes are fine</li>
              <li><CheckCircle2 /> No documents or passwords needed</li>
              <li><CheckCircle2 /> Agree the scope and fees before work starts</li>
            </ul>
            <Link to="/contact">Have a general question? Contact us <ArrowRight size={16} /></Link>
          </header>
          <div className="contact-form-card">
            {status === "sent" ? (
              <div ref={feedback} tabIndex={-1} role="status">
                <CheckCircle2 size={38} />
                <h2>Quote request sent</h2>
                <p>We’ll review your requirements and follow up by {method.toLowerCase()} to confirm the scope and any details we need.</p>
                <Link to="/services">Explore our services <ArrowRight size={16} /></Link>
              </div>
            ) : (
              <form onSubmit={requestQuote} onChange={() => startQuote(firm)}>
                <fieldset disabled={!!pending}>
                  <legend>Who needs support?</legend>
                  <div className="quote-choice">
                    {[false, true].map(isFirm => (
                      <button type="button" key={String(isFirm)} aria-pressed={firm === isFirm}
                        onClick={() => {
                          startQuote(isFirm);
                          if (firm === isFirm) return;
                          setFirm(isFirm);
                          if (!isFirm && practiceServices.has(service)) setService("");
                          if (isFirm && !service) setService("outsourcing");
                        }}>
                        {isFirm ? <Briefcase /> : <Building2 />}
                        {isFirm ? "Accounting firm" : "Business"}
                      </button>
                    ))}
                  </div>
                  <div className="quote-grid">
                    <label>Country or region
                      <input name="country" autoComplete="country-name" placeholder="Where are you based?" required pattern=".*\S.*" maxLength={100} />
                    </label>
                    <label>Primary service
                      <select required name="service" value={service} onChange={e => {
                        const slug = e.target.value;
                        setService(slug);
                        if (slug === "xero-bookkeeping") setSoftware("Xero");
                        if (slug === "quickbooks-bookkeeping") setSoftware("QuickBooks Online");
                      }}>
                        <option value="">Choose a service</option>
                        {services.filter(item => firm || !practiceServices.has(item.slug)).map(item =>
                          <option key={item.slug} value={item.slug}>{item.title}</option>)}
                      </select>
                    </label>
                    <label>Accounting software
                      <select required name="software" value={software} onChange={e => setSoftware(e.target.value)}>
                        <option value="">Choose software</option>
                        {platforms.map(name => <option key={name}>{name}</option>)}
                      </select>
                    </label>
                    <label>{firm ? "Client files per month" : "Transactions per month"}
                      <select required key={String(firm)} name={firm ? "monthly_client_files" : "monthly_transactions"} defaultValue="">
                        <option value="">Estimated volume</option>
                        {(firm ? ["1–5", "6–20", "21–50", "51+"] : ["0–100", "101–500", "501–2,000", "2,001+"]).map(v => <option key={v}>{v}</option>)}
                        <option>Unsure</option>
                      </select>
                    </label>
                    <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} /></label>
                    <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
                    <label>Preferred contact
                      <select name="preferred_contact" value={method} onChange={e => setMethod(e.target.value)}>
                        <option>Email</option><option>Phone</option><option>WhatsApp</option>
                      </select>
                    </label>
                    {method !== "Email" && <label>Phone with country code
                      <input name="phone" type="tel" autoComplete="tel" placeholder="+44 20 1234 5678" required maxLength={30} pattern="\+[ ]*[1-9]([ ]*[0-9]){5,14}[ ]*" title="Use + followed by the country code and number, with spaces if needed" />
                    </label>}
                  </div>
                  <label>Anything else? (optional)
                    <textarea name="message" rows={3} maxLength={1500} placeholder={firm ? "File types, handover deadlines or review process" : "Sales channels, currencies or months to catch up"} />
                  </label>
                </fieldset>
                <p className="form-privacy-note">Leave out financial records and client details. We use this information to answer your enquiry. <Link to="/privacy">Privacy policy</Link></p>
                <div ref={feedback} tabIndex={-1}>
                  {status === "failed" && <p role="alert">We couldn’t send your request. Please retry or email <a href="mailto:info@47accountants.com">info@47accountants.com</a>.</p>}
                  <DeferredCaptcha visible={!!pending} captchaRef={captcha} onTokenChange={verify} />
                  {pending && status !== "sending" && <button type="button" className="quote-edit" onClick={() => setPending(null)}>Edit details</button>}
                  {(!pending || status === "sending") && <button type="submit" className="form-submit-btn" disabled={!!pending}>{pending ? "Sending…" : "Request my quote"}</button>}
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
