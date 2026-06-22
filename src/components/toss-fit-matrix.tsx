import { tossFitRows } from "@/data/portfolio";

export function TossFitMatrix() {
  return (
    <section className="section indexed-section" id="fit">
      <div className="section-index" aria-hidden="true">04</div>
      <div className="section__header">
        <div>
          <p className="eyebrow">Job Fit Matrix Placeholder</p>
          <h2>지원 공고의 요구사항과 프로젝트 경험을 연결하는 제목 Placeholder입니다.</h2>
        </div>
        <p>
          공고에서 요구하는 역량을 어떤 프로젝트 근거로 보여줄지 정리하는 설명
          문구 Placeholder입니다.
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
