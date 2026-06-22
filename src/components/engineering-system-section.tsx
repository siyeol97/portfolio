import { engineeringMethods } from "@/data/portfolio";

export function EngineeringSystemSection() {
  return (
    <section className="section indexed-section" id="engineering">
      <div className="section-index" aria-hidden="true">
        07
      </div>
      <div className="section__header">
        <div>
          <p className="eyebrow">Engineering System Placeholder</p>
          <h2>프론트엔드 작업 원칙과 검증 방식을 보여주는 제목 Placeholder입니다.</h2>
        </div>
        <p>
          제품 구현을 어떤 기준으로 설계하고 검증했는지 정리할 설명 문구
          Placeholder입니다.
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
