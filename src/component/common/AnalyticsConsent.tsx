import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { measurementId, recordPage, trackConversion, trackJourney, setMeasurement } from "../../lib/analytics";
import Link from "./PageLink";
import "../../css/common/analytics.css";

const preference = "47a:analytics";
type Choice = "allow" | "decline" | null;

function savedChoice(): Choice {
  try {
    const value = localStorage.getItem(preference);
    if (value === "allow" || value === "decline") return value;
  } catch { /* Storage may be unavailable. Keep analytics off by default. */ }
  return null;
}

export default function AnalyticsConsent() {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState<Choice | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    setChoice(savedChoice());
    const edit = () => setEditing(true);
    const sync = (event: StorageEvent) => {
      if (event.key === preference || event.key === null) setChoice(savedChoice());
    };
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.origin === location.origin && link.pathname === "/quote/") trackJourney("quote_intent", new URL(link.href).searchParams.get("audience") === "firm" ? "firm" : undefined);
      if (link.hostname === "wa.me") trackConversion("whatsapp_click");
      else if (link.protocol === "mailto:") trackConversion("email_click");
      else if (link.protocol === "tel:") trackConversion("phone_click");
      else if (link.hasAttribute("download") && link.pathname.startsWith("/samples/")) {
        trackConversion("report_download", { report_name: link.pathname.split("/").pop() });
      }
    };
    window.addEventListener("47a:preferences", edit);
    window.addEventListener("storage", sync);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("47a:preferences", edit);
      window.removeEventListener("storage", sync);
      document.removeEventListener("click", click, true);
    };
  }, []);

  useEffect(() => {
    if (!measurementId) return;
    setMeasurement(choice === "allow");
    if (choice === "allow") recordPage(pathname);
  }, [choice, pathname]);

  if (!measurementId || choice === undefined || (choice && !editing)) return null;
  function choose(value: Exclude<Choice, null>) {
    try { localStorage.setItem(preference, value); } catch { /* Use the current session only. */ }
    setChoice(value);
    setEditing(false);
  }

  return (
    <aside className="analytics-choice" aria-label="Analytics preferences">
      <p>May we use Google Analytics cookies to measure visits and enquiries? You can change this in the footer. <Link to="/privacy">Privacy policy</Link></p>
      <div>
        <button type="button" onClick={() => choose("decline")}>Decline</button>
        <button type="button" onClick={() => choose("allow")}>Allow analytics</button>
      </div>
    </aside>
  );
}
