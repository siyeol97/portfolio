import { productLanes } from "@/data/portfolio";

export function ProductMap() {
  return (
    <section className="section" id="product">
      <div className="section__header">
        <div>
          <p className="eyebrow">Product Map</p>
          <h2>한 제품을 세 개의 프론트엔드 표면으로 나눠 운영했습니다.</h2>
        </div>
        <p>
          외부 공개용 문서이므로 내부 API 구조 대신 책임 경계와 사용자 흐름을
          중심으로 설명합니다.
        </p>
      </div>

      <div className="product-map">
        {productLanes.map((lane) => (
          <article className="lane-card" key={lane.eyebrow}>
            <p className="lane-card__eyebrow">{lane.eyebrow}</p>
            <h3>{lane.title}</h3>
            <p className="lane-card__description">{lane.description}</p>
            <ul className="bullet-list">
              {lane.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
