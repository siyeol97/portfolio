import Image from "next/image";
import { musicDiggingProject } from "@/data/portfolio";
import { StoreLink } from "./store-link";

export function SupportingProject() {
  return (
    <section className="music-section" id="music-digging">
      <div className="music-section__index" aria-hidden="true">06</div>
      <div className="music-section__content">
        <div className="music-section__logo-row">
          <Image
            src="/music-digging/logo-52.png"
            width={220}
            height={220}
            alt="52!"
            className="music-section__logo"
          />
          <nav className="store-link-group" aria-label="52! 스토어 링크">
            {musicDiggingProject.storeLinks.map((link) => (
              <StoreLink key={link.label} link={link} tone="dark" />
            ))}
          </nav>
        </div>
        <p className="eyebrow eyebrow--dark">Side Project Placeholder</p>
        <h2>사이드 프로젝트의 제품 성격과 기술적 도전을 요약하는 제목 Placeholder입니다.</h2>
        <p>{musicDiggingProject.description}</p>
        <div className="music-section__grid">
          <article>
            <span aria-hidden="true">01</span>
            <h3>외부 서비스 연동 Placeholder</h3>
            <p>로그인, 권한, 검색, 재생 같은 외부 서비스 연동 내용을 입력할 Placeholder입니다.</p>
          </article>
          <article>
            <span aria-hidden="true">02</span>
            <h3>모바일 인터랙션 Placeholder</h3>
            <p>피드, 업로드, 프로필 등 모바일 화면 흐름을 설명할 Placeholder입니다.</p>
          </article>
          <article>
            <span aria-hidden="true">03</span>
            <h3>Native/BFF 경계 Placeholder</h3>
            <p>네이티브 모듈, BFF, 타입 공유 경계를 어떻게 다뤘는지 입력할 Placeholder입니다.</p>
          </article>
        </div>
        <div className="tag-list tag-list--dark">
          {musicDiggingProject.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
