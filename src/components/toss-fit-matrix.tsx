import { CheckCircle2 } from "lucide-react";
import { tossFitRows } from "@/data/portfolio";

export function TossFitMatrix() {
  return (
    <section className="section" id="fit">
      <div className="section__header">
        <div>
          <p className="eyebrow">Toss Fit</p>
          <h2>공고의 요구사항을 실제 운영 경험으로 연결합니다.</h2>
        </div>
        <p>
          기술 이름을 나열하기보다, 어떤 문제를 어떤 판단으로 구조화했는지
          먼저 보이도록 구성했습니다.
        </p>
      </div>

      <div className="matrix">
        {tossFitRows.map((row) => (
          <div className="matrix__row" key={row.signal}>
            <div className="matrix__signal">
              <CheckCircle2 size={18} strokeWidth={2.5} />
              {row.signal}
            </div>
            <p className="matrix__evidence">{row.evidence}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
