import { tossFitRows } from "@/data/portfolio";

export function TossFitMatrix() {
  return (
    <section className="section indexed-section" id="fit">
      <div className="section-index" aria-hidden="true">04</div>
      <div className="section__header">
        <div>
          <p className="eyebrow">Toss Fit Matrix</p>
          <h2>공고의 요구사항을 SITI의 실제 운영 경험으로 연결합니다.</h2>
        </div>
        <p>
          웹뷰, 데스크톱 서비스, Internal Product, 복잡도 추상화, 개발환경
          개선을 별도 근거로 분리했습니다.
        </p>
      </div>

      <div className="fit-matrix">
        {tossFitRows.map((row, index) => (
          <article className="fit-row" key={row.signal}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{row.signal}</h3>
            <p>{row.tossRequirement}</p>
            <strong>{row.evidence}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
