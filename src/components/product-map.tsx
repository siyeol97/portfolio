import { productSurfaces, sitiProject } from "@/data/portfolio";
import { StoreLink } from "./store-link";

export function ProductMap() {
  return (
    <section className="section indexed-section" id="siti">
      <div className="section-index" aria-hidden="true">
        02
      </div>
      <div className="section__header section__header--with-actions">
        <div>
          <p className="eyebrow">Product System Placeholder</p>
          <div className="section-title-row">
            <h2>
              대표 제품을 user-web, user-app, admin-web 관점으로 나누어
              설명하는 제목 Placeholder입니다.
            </h2>
            <nav className="store-link-group" aria-label="SITI 스토어 링크">
              {sitiProject.storeLinks.map((link) => (
                <StoreLink key={link.label} link={link} />
              ))}
            </nav>
          </div>
        </div>
        <p>{sitiProject.description}</p>
      </div>

      <div className="surface-grid">
        {productSurfaces.map((surface) => (
          <article className="surface-panel" key={surface.id}>
            <span className="surface-panel__index" aria-hidden="true">
              {surface.index}
            </span>
            <p className="surface-panel__name">{surface.name}</p>
            <h3>{surface.role}</h3>
            <p className="surface-panel__stack">{surface.stack}</p>
            <p className="surface-panel__description">{surface.description}</p>
            <ul className="number-list">
              {surface.responsibilities.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
            <strong className="surface-panel__signal">
              {surface.tossSignal}
            </strong>
          </article>
        ))}
      </div>
    </section>
  );
}
