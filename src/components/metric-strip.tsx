import { metrics } from "@/data/portfolio";

export function MetricStrip() {
  return (
    <section className="metric-strip" aria-labelledby="siti-operating-signals">
      <h2 className="metric-strip__label" id="siti-operating-signals">
        Operating Signals Placeholder
      </h2>
      <div className="metric-strip__items">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <p className="metric-card__value">{metric.value}</p>
            <p className="metric-card__label">{metric.label}</p>
            <p className="metric-card__note">{metric.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
