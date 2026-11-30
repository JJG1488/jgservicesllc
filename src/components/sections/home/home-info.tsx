import { Icon } from "@/components/ui/icons";
import { homeStats, homeTrust } from "@/data/home";
import { processPhases } from "@/data/process";
import { services } from "@/data/services";

/* The quieter half of the home page: numbers, prices, process, trust.
   All content comes from src/data; these components only lay it out. */

export function HomeStats() {
  return (
    <section className="hx-sec hx-solid hx-stats-sec" aria-label="By the numbers">
      <div className="wrap">
        <ul className="hx-stat-grid">
          {homeStats.map((s) => (
            <li key={s.label} className="hx-stat">
              <span className="display grad-text hx-stat-n">{s.value}</span>{" "}
              <span className="hx-stat-l">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeServices() {
  return (
    <section className="hx-sec hx-solid" id="services" aria-labelledby="svc-title">
      <div className="wrap hx-svc-wrap">
        <div className="hx-sec-head">
          <h2 id="svc-title" className="display hx-h2">
            What it costs
          </h2>
          <p>Starting prices. Every project gets a fixed quote before work begins.</p>
        </div>
        <ul className="hx-svc-list">
          {services.map((s) => (
            <li key={s.id} className="hx-svc">
              <h3 className="display">{s.title}</h3>
              <span className="hx-price">{s.pricing}</span>
              <p>{s.shortDescription}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeProcess() {
  return (
    <section className="hx-sec hx-solid" id="process" aria-labelledby="proc-title">
      <div className="wrap">
        <div className="hx-sec-head">
          <h2 id="proc-title" className="display hx-h2">
            How it goes
          </h2>
        </div>
        <ol className="hx-steps">
          {processPhases.map((p, i) => (
            <li key={p.n} className="hx-step">
              <span className="display grad-text hx-step-n" aria-hidden="true">
                {i + 1}
              </span>
              <span className="hx-when">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HomeTrust() {
  return (
    <section className="hx-sec hx-solid" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="hx-sec-head">
          <h2 id="trust-title" className="display hx-h2">
            Check the work yourself
          </h2>
          <p>Every build above is live, so you can open it on your own phone.</p>
        </div>
        <ul className="hx-trust">
          {homeTrust.map((t) => (
            <li key={t.title}>
              <Icon name={t.icon} size={26} />
              <div>
                <b>{t.title}</b>
                <span>{t.desc}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
