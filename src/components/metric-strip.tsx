import { metrics } from "@/data/portfolio";

export function MetricStrip() {
  return (
    <section className="metric-strip" aria-label="SITI 운영 성과">
      {metrics.map((metric) => (
        <article className="metric-card" key={metric.label}>
          <p className="metric-card__label">{metric.label}</p>
          <p className="metric-card__value">{metric.value}</p>
          <p className="metric-card__note">{metric.note}</p>
        </article>
      ))}
    </section>
  );
}
