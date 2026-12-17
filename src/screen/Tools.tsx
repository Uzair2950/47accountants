import { useId, useRef, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "../component/common/Navbar";
import Footer from "../component/common/Footer";
import Breadcrumbs from "../component/common/Breadcrumbs";
import Link from "../component/common/PageLink";
import { toolHub, tools } from "../data/planning";
import { trackJourney } from "../lib/analytics";
import NotFound from "./NotFound";
import "../css/services/service-page.css";
import "../css/services/planning.css";

type Calculator = {
  fields: string[];
  increments?: number[];
  whole?: number[];
  positive?: number[];
  method: string;
  example: string;
  service: string;
  calculate: (values: number[]) => [string, string][];
};

const format = new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format;
const calculators: Record<string, Calculator> = {
  "bookkeeping-cost-estimator": {
    fields: ["Transactions per month", "Minutes per transaction", "Monthly review hours", "Hourly cost including employment costs", "Monthly software and overhead"],
    increments: [10, 1, 1, 1, 1],
    whole: [0],
    method: "Multiply transactions by minutes per transaction and divide by 60. Add review hours, then multiply total hours by your hourly cost and add monthly overhead. Use a blended hourly cost if two people share the work.",
    example: "At 300 transactions taking 3 minutes each, allow 15 hours for processing. Four hours of review bring the total to 19 hours before any one-off catch-up work.",
    service: "bookkeeping",
    calculate: ([count, minutes, review, rate, overhead]) => {
      const hours = count * minutes / 60 + review;
      return [["Total hours per month", format(hours)], ["Monthly labour cost", format(hours * rate)], ["Estimated monthly cost", format(hours * rate + overhead)]];
    },
  },
  "profitability-calculator": {
    fields: ["Revenue", "Variable operating costs", "Fixed operating costs"],
    increments: [100, 100, 100],
    method: "Use one period. Subtract both costs from revenue for operating profit, then divide by revenue for margin. Break-even revenue equals fixed costs divided by the contribution margin ratio, assuming a constant sales mix and variable cost per unit.",
    example: "If variable costs absorb 60% of sales, each unit of revenue leaves 0.40 towards fixed costs. Fixed costs of 4,000 require sales of 10,000 to break even. With no sales the ratio is unknown.",
    service: "business-advisory",
    calculate: ([sales, variable, fixed]) => {
      const profit = (Math.round(sales * 100) - Math.round(variable * 100) - Math.round(fixed * 100)) / 100;
      return [["Operating profit or loss", format(profit)], ["Operating margin", sales ? format(profit / sales * 100) + "%" : "Undefined at zero revenue"],
        ["Break-even revenue", !sales ? "Needs a sales history" : sales <= variable ? "No positive contribution" : format(fixed * sales / (sales - variable))]];
    },
  },
  "outsourcing-capacity-calculator": {
    fields: ["Client files due", "Internal preparation hours available", "Extra outsourced preparation hours", "Preparation minutes per file", "Reviewer hours available", "Review minutes per file"],
    whole: [0], positive: [3, 5],
    method: "Use the same deadline for all hours. Divide available minutes by minutes per file and round down. Completed files cannot exceed demand, preparation capacity or review capacity. Allow separately for rework and missing records.",
    example: "With 20 files due, 10 hours of preparation and one hour per file, your team can prepare 10. Another 10 hours would cover all 20, but three reviewer hours at 15 minutes per file cap completion at 12.",
    service: "outsourcing",
    calculate: ([due, own, extra, prep, reviewers, review]) => {
      const capacity = (hours: number, minutes: number) => Math.floor(Math.round(hours * 100) * 60 / Math.round(minutes * 100));
      const reviewLimit = capacity(reviewers, review);
      const before = Math.min(due, capacity(own, prep), reviewLimit);
      const after = Math.min(due, capacity(own + extra, prep), reviewLimit);
      return [["Completed in-house", format(before)], ["Reviewer capacity", format(reviewLimit)], ["Completed with outsourcing", format(after)], ["Extra files completed", format(after - before)], ["Files still outstanding", format(due - after)]];
    },
  },
};

function FigureInput({ label, increment, min, whole, onAdjust }: {
  label: string;
  increment: number;
  min: number;
  whole: boolean;
  onAdjust: () => void;
}) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);

  // Native step controls validation too. Keep typed cents valid independently of the arrows.
  function adjust(direction: number) {
    const input = ref.current;
    if (!input) return;
    const current = input.valueAsNumber || 0;
    const next = Math.round(current * 100 + direction * increment * 100) / 100;
    input.valueAsNumber = Math.min(Number(input.max), Math.max(min, next));
    onAdjust();
  }

  return <div className="planner-field">
    <label htmlFor={id}>{label}</label>
    <div className="planner-number">
      <input ref={ref} id={id} type="number" min={min} max={1000000000} step={whole ? 1 : 0.01} required
        onKeyDown={event => {
          if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
          event.preventDefault();
          adjust(event.key === "ArrowUp" ? 1 : -1);
        }} />
      <div className="planner-arrows">
        <button type="button" aria-label={"Increase " + label + " by " + increment} onClick={() => adjust(1)}>
          <ChevronUp size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label={"Decrease " + label + " by " + increment} onClick={() => adjust(-1)}>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>;
}

function CalculatorForm({ slug }: { slug: string }) {
  const config = calculators[slug];
  const [rows, setRows] = useState<[string, string][]>([]);
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const inputs = event.currentTarget.querySelectorAll("input");
    setRows(config.calculate(Array.from(inputs, input => input.valueAsNumber)));
    trackJourney("calculator_complete");
  }
  return <section className="worked-example handover-example planner">
    <form onSubmit={calculate} onChange={() => setRows([])} onReset={() => setRows([])} autoComplete="off">
      <h2>Your figures</h2>
      <noscript>Enable JavaScript to calculate results on your device.</noscript>
      <p>{config.service === "outsourcing" ? "Use one group of similar files and separate review time from preparation." : "Use one currency throughout. Amounts are shown in that currency."} Calculations stay in this browser. Results are estimates, not service quotes.</p>
      {config.fields.map((label, i) => <FigureInput key={label} label={label}
        increment={config.increments?.[i] ?? 1} min={config.positive?.includes(i) ? 0.01 : 0}
        whole={config.whole?.includes(i) ?? false} onAdjust={() => setRows([])} />)}
      <div><button type="submit" className="service-primary-btn">Calculate</button> <button type="reset" className="service-secondary-btn">Reset</button></div>
      <div aria-live="polite" aria-atomic="true">
        {rows.length > 0 && <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      </div>
    </form>
    <aside>
      <h2>How it works</h2><p>{config.method}</p>
      <h3>Worked example</h3><p>{config.example}</p>
      <h3>Discuss your workload</h3>
      <p>We’ll confirm the scope for your country and software. Enter only the details you want to share on the next page.</p>
      <p><Link to={"/quote?service=" + config.service}>Get a custom quote</Link> or <Link to="/contact#booking-section">book a consultation</Link>.</p>
    </aside>
  </section>;
}

export default function Tools() {
  const { tool } = useParams();
  const page = tool ? tools.find(item => item.path === "/tools/" + tool) : toolHub;
  if (!page || (tool && !calculators[tool])) return <NotFound />;
  return <div className="services-hub-page">
    <Navbar />
    <main>
      <header className="services-hub-hero"><div className="services-hub-container">
        <Breadcrumbs items={[...(tool ? [{label: toolHub.name, path: toolHub.path}] : []), {label: page.name}]} />
        <p className="service-section-badge">Business and practice planning</p>
        <h1>{page.name}</h1><p>{page.description}</p>
      </div></header>
      {tool && <CalculatorForm key={tool} slug={tool} />}
      <section className="specialist-links related-services">
        <h2>{tool ? "More calculators" : "Choose a calculator"}</h2>
        <div className="related-services-grid">{tools.filter(item => item !== page).map(item =>
          <Link key={item.path} to={item.path}><span>{item.name}</span><ArrowRight /><small>{item.description}</small></Link>)}</div>
      </section>
    </main>
    <Footer />
  </div>;
}
