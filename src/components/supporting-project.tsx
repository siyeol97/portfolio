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
        <p className="eyebrow eyebrow--dark">Music Digging</p>
        <h2>52! is a music digging app built around clips, Apple Music, and native playback.</h2>
        <p>{musicDiggingProject.description}</p>
        <div className="music-section__grid">
          <article>
            <span aria-hidden="true">01</span>
            <h3>Apple Music-only MVP</h3>
            <p>Apple 로그인, Apple Music 권한, MusicKit 검색/재생/저장을 중심으로 구성했습니다.</p>
          </article>
          <article>
            <span aria-hidden="true">02</span>
            <h3>Clip feed and upload</h3>
            <p>세로형 클립 피드, 튜토리얼 업로드, 프로필 클립 그리드로 모바일 제품 흐름을 만들었습니다.</p>
          </article>
          <article>
            <span aria-hidden="true">03</span>
            <h3>Native and BFF contract</h3>
            <p>React Native, iOS native module, Fastify/Prisma BFF, shared types를 함께 관리했습니다.</p>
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
