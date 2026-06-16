import { engineeringMethods } from "@/data/portfolio";

export function EngineeringSystemSection() {
  return (
    <section className="section indexed-section" id="engineering">
      <div className="section-index" aria-hidden="true">
        07
      </div>
      <div className="section__header">
        <div>
          <p className="eyebrow">Engineering System</p>
          <h2>기능보다 먼저 경계, 검증, 운영 흐름을 정리합니다.</h2>
        </div>
        <p>
          토스 공고의 WebView, Internal Product, 개발환경 개선 요구사항과 직접
          연결되는 작업 방식입니다.
        </p>
      </div>
      <div className="method-grid">
        {engineeringMethods.map((method) => (
          <article className="method-card" key={method.title}>
            <h3>{method.title}</h3>
            <p>{method.description}</p>
            <strong>{method.evidence}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
