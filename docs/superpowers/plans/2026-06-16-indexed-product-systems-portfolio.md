# Indexed Product Systems Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Rebuild the portfolio into an indexed editorial product-systems portfolio for Toss Frontend Developer submission, centered on SITI and supported by 52!.

**Architecture:** Keep the existing Next.js App Router single-page structure, but replace the current card-heavy presentation with a section-indexed editorial layout. Store all portfolio content in `src/data/portfolio.ts`, render sections from focused React components, and use `src/app/globals.css` for the black/white grid, sticky rails, responsive rules, and reduced-motion behavior.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, `motion/react`, `lucide-react`, local Pretendard font, static assets under `public/`.

---

## Source Evidence

- `src/data/portfolio.ts` already contains SITI metrics, case studies, store links, and 52! App Store link.
- `/Users/leesiyeol/Documents/Codex/2026-05-27/10-url-1-https-toss-im/resume_career_modern_v7.pdf` confirms SITI user web, React Native app shell, admin web, KOPIS recovery, WebView contract, internal admin, and FE Agent workflow.
- `/Users/leesiyeol/Desktop/user-web/AGENTS.md` and README confirm user-web is Next.js App Router, MUI, Zustand, TanStack Query, and mobile WebView is a primary runtime.
- `/Users/leesiyeol/Desktop/user-app/AGENTS.md` and README confirm user-app is Expo/React Native/WebView with native route, bridge, Safe Area, Android back, token pass, and booking-site WebView behavior.
- `/Users/leesiyeol/Desktop/admin-web/AGENTS.md` and README confirm admin-web is Next.js 14 App Router, MUI, Emotion, React Hook Form, TanStack Query, Zustand, and a desktop internal admin.
- Toss job posting `https://toss.im/career/job-detail?job_id=4071101003&sub_position_id=4071101003&company=%ED%86%A0%EC%8A%A4` emphasizes WebView services, desktop/B2B services, internal products, frontend developer experience, complex requirement abstraction, React/TypeScript/Next.js, and proactive problem solving.

## File Structure

- Modify `src/data/portfolio.ts`: expand data model for indexed sections, SITI surfaces, Toss fit matrix, engineering methods, app store links, and 52! content.
- Modify `src/app/page.tsx`: render final section order: Cover, Positioning, SITI System, Case Index, Toss Fit Matrix, Dark Transition, 52!, Engineering System, Archive.
- Modify `src/components/site-header.tsx`: use section anchors for the final structure and remove app store links from global header.
- Modify `src/components/site-footer.tsx`: archive-only footer with GitHub and resume links; no app store links and no temporary email.
- Modify `src/components/hero-section.tsx`: convert into the `00 Cover` and opening positioning treatment while preserving component name to minimize import churn.
- Modify `src/components/metric-strip.tsx`: convert metrics into a line-based editorial strip.
- Modify `src/components/product-map.tsx`: convert product map into SITI system surface section with store-logo buttons beside the SITI title.
- Modify `src/components/case-studio.tsx`: convert card grid into large indexed case navigation.
- Modify `src/components/case-detail-panel.tsx`: render problem, judgment, implementation, result, public boundary in a dense editorial panel.
- Modify `src/components/toss-fit-matrix.tsx`: expand into a required job-fit matrix.
- Modify `src/components/supporting-project.tsx`: convert into 52! section with logo, App Store logo button, and mobile product details.
- Create `src/components/dark-transition.tsx`: black transition section between SITI and 52!.
- Create `src/components/engineering-system-section.tsx`: engineering operating-method section.
- Create `src/components/store-link.tsx`: reusable icon-only app store link with `aria-label`.
- Modify `src/app/globals.css`: replace current green/card visual system with indexed black/white editorial system.
- Create `public/store/apple.svg`: icon-only Apple/App Store logo.
- Create `public/store/google-play.svg`: icon-only Google Play triangle logo.
- Create `public/music-digging/logo-52.png`: copied from `/Users/leesiyeol/Desktop/music-digging/apps/rn-app/src/assets/images/52_new_logo.png`.
- Create `public/resume/resume_career_modern_v7.pdf`: copied from `/Users/leesiyeol/Documents/Codex/2026-05-27/10-url-1-https-toss-im/resume_career_modern_v7.pdf`.

---

### Task 1: Data Model And Content

**Files:**
- Modify: `src/data/portfolio.ts`

- [x] **Step 1: Replace content types with final data contracts**

Use these exported types at the top of `src/data/portfolio.ts`:

```ts
export type StoreLink = {
  label: string;
  href: string;
  icon: "apple" | "google-play";
};

export type Metric = {
  label: string;
  value: string;
  note: string;
};

export type ProductSurface = {
  id: "user-web" | "user-app" | "admin-web";
  index: string;
  name: string;
  role: string;
  stack: string;
  description: string;
  responsibilities: string[];
  tossSignal: string;
};

export type TossFitRow = {
  signal: string;
  tossRequirement: string;
  evidence: string;
};

export type FlowStep = {
  label: string;
  detail: string;
};

export type CaseStudy = {
  id: "kopis" | "webview" | "admin" | "pivot" | "agent";
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  tossSignal: string;
  problem: string;
  why: string;
  judgment: string;
  implementation: string[];
  result: string[];
  publicBoundary: string;
  tags: string[];
  flow: FlowStep[];
};

export type EngineeringMethod = {
  title: string;
  description: string;
  evidence: string;
};

export type AppProject = {
  title: string;
  subtitle: string;
  description: string;
  storeLinks: StoreLink[];
  tags: string[];
};
```

- [x] **Step 2: Keep public links and add store-link grouping**

Use this `links` object and app project constants:

```ts
export const links = {
  github: "https://github.com/siyeol97",
  resume: "/resume/resume_career_modern_v7.pdf",
  sitiAppStore: "https://apps.apple.com/kr/app/id6746325816",
  sitiGooglePlay:
    "https://play.google.com/store/apps/details?id=com.remarkable.siti&pli=1",
  musicDiggingAppStore: "https://apps.apple.com/kr/app/id6759516757",
};

export const sitiProject: AppProject = {
  title: "SITI",
  subtitle: "공연 티켓 기록/공유 서비스",
  description:
    "사용자 웹, React Native WebView 앱 셸, 내부 운영 어드민을 하나의 제품 시스템으로 구축하고 운영했습니다.",
  storeLinks: [
    { label: "SITI App Store", href: links.sitiAppStore, icon: "apple" },
    { label: "SITI Google Play", href: links.sitiGooglePlay, icon: "google-play" },
  ],
  tags: ["user-web", "user-app", "admin-web", "WebView", "Internal Product"],
};

export const musicDiggingProject: AppProject = {
  title: "52!",
  subtitle: "Apple Music 기반 음악 디깅 앱",
  description:
    "Apple 로그인, Apple Music 권한, 세로형 클립 피드, 클립 업로드, 프로필 경험을 React Native와 iOS native module, Fastify/Prisma BFF로 연결한 모바일 MVP입니다.",
  storeLinks: [
    { label: "52! App Store", href: links.musicDiggingAppStore, icon: "apple" },
  ],
  tags: ["React Native", "Apple Music", "MusicKit", "Clip Feed", "BFF"],
};
```

- [x] **Step 3: Update SITI surfaces**

Replace `productLanes` with `productSurfaces`:

```ts
export const productSurfaces: ProductSurface[] = [
  {
    id: "user-web",
    index: "01",
    name: "user-web",
    role: "사용자가 티켓을 등록하고 기록/공유하는 제품 표면",
    stack: "Next.js App Router · TypeScript · MUI · Zustand · TanStack Query",
    description:
      "티켓 등록, 예매내역 불러오기, 예매 인증, 티켓북, 커뮤니티, 미디어 보관함을 연결했습니다.",
    responsibilities: [
      "KOPIS 회차 불일치가 등록 실패로 끝나지 않도록 회차 직접 생성 흐름 설계",
      "티켓 등록/수정/인증 상태와 라우트 진입점을 제품 피벗 이후 구조로 재정리",
      "티켓북, 커뮤니티, 미디어 보관함 진입과 TanStack Query 갱신 범위 정리",
      "ReactNativeWebView bridge 호출부와 native route 책임 경계 관리",
    ],
    tossSignal: "토스앱 내 웹뷰 서비스와 모바일 웹 제품 표면",
  },
  {
    id: "user-app",
    index: "02",
    name: "user-app",
    role: "웹 기능을 앱 경험으로 안정화하는 React Native WebView shell",
    stack: "Expo · React Native · Expo Router · React Native WebView · Firebase",
    description:
      "WebView message, token pass, Safe Area, foreground 복귀, Android back, 외부 URL fallback을 웹-앱 계약으로 관리했습니다.",
    responsibilities: [
      "LCWebView와 message handler를 중심으로 웹/앱 이벤트 계약 관리",
      "token pass, foreground, Safe Area, system UI theme 전달 흐름 정리",
      "Android hardware back, external URL, native route fallback 처리",
      "예매처 WebView DOM readiness와 NOL Ticket popup 분기처럼 플랫폼별 이슈 대응",
    ],
    tossSignal: "네이티브 앱처럼 업데이트되는 앱 내 WebView 서비스",
  },
  {
    id: "admin-web",
    index: "03",
    name: "admin-web",
    role: "사용자 서비스 정책을 반영하는 데스크톱 운영 제품",
    stack:
      "Next.js 14 App Router · TypeScript · MUI · Emotion · React Hook Form · TanStack Query",
    description:
      "공연/회차, 좌석/가격/할인, 주문/발권, 회원/신고, 공지/이벤트/배너/매거진/커뮤니티 채널을 관리하는 내부 운영 도구를 구축했습니다.",
    responsibilities: [
      "공연/회차/좌석/가격/할인 정책 입력과 검증 흐름 구현",
      "주문/발권, 회원/신고, 콘텐츠 운영 도구의 목록/상세/필터 패턴 정리",
      "Server Actions, revalidatePath, TanStack Query 갱신 범위 분리",
      "운영자가 개발자 의존 없이 사용자 화면 정책을 안전하게 반영하도록 설계",
    ],
    tossSignal: "B2B/데스크톱 서비스와 Internal Product 경험",
  },
];
```

- [x] **Step 4: Reorder case studies for interviewer fit**

Set the `caseStudies` order to `kopis`, `webview`, `admin`, `pivot`, `agent`. Preserve existing detailed copy where it is already accurate, but add `index` and `tossSignal` to each object:

```ts
// Object order:
// 1. kopis: "고객 보이스 기반 제품 완성도 개선"
// 2. webview: "토스앱 내 WebView 서비스 구현"
// 3. admin: "데스크톱/Internal Product 구축"
// 4. pivot: "성숙한 서비스로 성장시키는 제품 구조 재설계"
// 5. agent: "프론트엔드 개발환경과 검증 흐름 개선"
```

- [x] **Step 5: Expand Toss fit rows**

Use these rows:

```ts
export const tossFitRows: TossFitRow[] = [
  {
    signal: "앱 내 WebView 구현",
    tossRequirement: "토스앱 내 다양한 서비스를 웹뷰로 구현",
    evidence:
      "user-app의 LCWebView, message handler, token pass, Safe Area, Android back, external URL fallback을 user-web bridge와 계약 단위로 관리했습니다.",
  },
  {
    signal: "데스크톱/Internal Product",
    tossRequirement: "고객사, 제휴사, 임직원이 사용하는 데스크톱 서비스",
    evidence:
      "admin-web에서 공연/회차/좌석/가격/할인, 주문/발권, 회원/신고, 콘텐츠/커뮤니티 정책을 관리하는 내부 운영 제품을 구축했습니다.",
  },
  {
    signal: "복잡한 요구사항 추상화",
    tossRequirement: "복잡하고 어려운 요구사항을 단순한 문제로 추상화",
    evidence:
      "KOPIS 외부 데이터 불일치, 수동 생성 회차, 예매내역 인증, 관리자 출처 정책을 회차 식별 기준과 복구 흐름으로 분리했습니다.",
  },
  {
    signal: "주도적 문제 발견",
    tossRequirement: "주도적으로 문제를 발견하고 분석해 솔루션 제안",
    evidence:
      "VOC 145건을 분류해 티켓 등록 실패 원인을 찾고, 문의 중심 대응을 사용자 직접 복구 흐름으로 전환했습니다.",
  },
  {
    signal: "FE 개발환경 개선",
    tossRequirement: "최고의 사용감을 위한 프론트엔드 개발환경 개선",
    evidence:
      "Jira, Lambda/SQS, EC2 runner, Codex Cloud, GitHub Actions, Slack을 연결해 영향 범위 판정, 승인, 검증, draft PR 흐름을 통제했습니다.",
  },
  {
    signal: "React/TypeScript/Next.js",
    tossRequirement: "React, TypeScript, Next.js 기반 프론트엔드 개발",
    evidence:
      "user-web은 Next.js 15/React 19, admin-web은 Next.js 14/React 18 기반으로 운영되며 TypeScript DTO와 상태 모델을 중심으로 구현했습니다.",
  },
];
```

- [x] **Step 6: Add engineering methods**

Append:

```ts
export const engineeringMethods: EngineeringMethod[] = [
  {
    title: "Product correctness",
    description: "사용자가 실패에서 복구할 수 있는 상태와 라우트를 먼저 설계합니다.",
    evidence: "KOPIS 회차 직접 생성, 예매내역 인증 재선택, 티켓 등록 폼 상태 반영",
  },
  {
    title: "Operational clarity",
    description: "운영 정책이 사용자 화면에 반영되는 범위와 갱신 기준을 분리합니다.",
    evidence: "admin-web의 공연/회차/콘텐츠 정책 관리, revalidatePath, Query cache",
  },
  {
    title: "Mobile boundary",
    description: "웹과 앱이 공유할 상태와 앱 전용 상태를 명시적인 bridge 계약으로 나눕니다.",
    evidence: "LCWebView, native route, token pass, Safe Area, Android back",
  },
  {
    title: "Quality loop",
    description: "작업 접수부터 검증, 리뷰, 알림까지 추적 가능한 흐름으로 관리합니다.",
    evidence: "Sentry, GitHub Actions, Jira, Slack, draft PR 중심 FE Agent workflow",
  },
];
```

- [x] **Step 7: Run typecheck after data update**

Run:

```bash
npm run typecheck
```

Expected: it may fail because components still import `productLanes` or old data shapes. Continue to Task 2 and make components match the new data model.

---

### Task 2: Static Assets And Store Link Component

**Files:**
- Create: `public/store/apple.svg`
- Create: `public/store/google-play.svg`
- Create: `public/music-digging/logo-52.png`
- Create: `public/resume/resume_career_modern_v7.pdf`
- Create: `src/components/store-link.tsx`

- [x] **Step 1: Create asset directories and copy static files**

Run:

```bash
mkdir -p public/store public/music-digging public/resume
cp /Users/leesiyeol/Desktop/music-digging/apps/rn-app/src/assets/images/52_new_logo.png public/music-digging/logo-52.png
cp /Users/leesiyeol/Documents/Codex/2026-05-27/10-url-1-https-toss-im/resume_career_modern_v7.pdf public/resume/resume_career_modern_v7.pdf
```

Expected:

```bash
test -f public/music-digging/logo-52.png
test -f public/resume/resume_career_modern_v7.pdf
```

- [x] **Step 2: Add Apple icon SVG**

Create `public/store/apple.svg`:

```svg
<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M12.4184 4.32778C11.8635 5.00994 10.936 5.51525 10.1989 5.51525C10.1078 5.51525 10.025 5.49841 9.97532 5.48998C9.96704 5.44788 9.94219 5.32155 9.94219 5.1868C9.94219 4.32778 10.3728 3.46876 10.8449 2.92977C11.4329 2.22234 12.4267 1.70019 13.2548 1.6665C13.2714 1.75914 13.2797 1.87705 13.2797 1.99495C13.2797 2.85397 12.9236 3.70457 12.4184 4.32778ZM12.9981 5.69211C13.4619 5.69211 15.143 5.74264 16.2445 7.35119C16.1451 7.42699 14.4805 8.38707 14.4805 10.5262C14.4805 12.9938 16.6006 13.8781 16.6668 13.8949C16.6585 13.9539 16.3273 15.0908 15.5488 16.2614C14.8449 17.2805 14.1078 18.3163 12.9981 18.3163C11.8801 18.3163 11.5902 17.651 10.3149 17.651C9.05606 17.651 8.60886 18.3332 7.59851 18.3332C6.57159 18.3332 5.85938 17.3815 5.04778 16.2193C4.0954 14.8466 3.3335 12.7159 3.3335 10.6946C3.3335 7.46068 5.40389 5.74264 7.44944 5.74264C8.52604 5.74264 9.42045 6.45849 10.1078 6.45849C10.7538 6.45849 11.7641 5.69211 12.9981 5.69211Z" />
</svg>
```

- [x] **Step 3: Add Google Play icon SVG**

Create `public/store/google-play.svg`:

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M4.4 3.24C4.15 3.5 4 3.89 4 4.43v15.14c0 .54.15.93.4 1.19l8.32-8.76L4.4 3.24Z" fill="#34A853"/>
  <path d="M15.49 9.09 12.72 12l2.77 2.91 3.55-2.02c1.01-.58 1.01-1.2 0-1.78l-3.55-2.02Z" fill="#FBBC05"/>
  <path d="m4.4 3.24 8.32 8.76 2.77-2.91L5.68 3.5c-.52-.3-.96-.37-1.28-.26Z" fill="#4285F4"/>
  <path d="m4.4 20.76 11.09-5.85L12.72 12 4.4 20.76c.32.11.76.04 1.28-.26Z" fill="#EA4335"/>
</svg>
```

- [x] **Step 4: Create reusable icon-only store link**

Create `src/components/store-link.tsx`:

```tsx
import Image from "next/image";
import type { StoreLink as StoreLinkData } from "@/data/portfolio";

type StoreLinkProps = {
  link: StoreLinkData;
  tone?: "light" | "dark";
};

const storeIconSrc: Record<StoreLinkData["icon"], string> = {
  apple: "/store/apple.svg",
  "google-play": "/store/google-play.svg",
};

export function StoreLink({ link, tone = "light" }: StoreLinkProps) {
  return (
    <a
      className={`store-link store-link--${tone}`}
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={link.label}
      title={link.label}
    >
      <Image src={storeIconSrc[link.icon]} width={24} height={24} alt="" />
    </a>
  );
}
```

- [x] **Step 5: Run asset and type checks**

Run:

```bash
test -f public/store/apple.svg
test -f public/store/google-play.svg
test -f public/music-digging/logo-52.png
test -f public/resume/resume_career_modern_v7.pdf
npm run typecheck
```

Expected: typecheck may still fail until all components are migrated to the new data model.

---

### Task 3: App Shell, Header, Footer, And Section Order

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/site-header.tsx`
- Modify: `src/components/site-footer.tsx`
- Create: `src/components/dark-transition.tsx`
- Create: `src/components/engineering-system-section.tsx`

- [x] **Step 1: Update page section order**

Replace `src/app/page.tsx` with:

```tsx
import { CaseStudio } from "@/components/case-studio";
import { DarkTransition } from "@/components/dark-transition";
import { EngineeringSystemSection } from "@/components/engineering-system-section";
import { HeroSection } from "@/components/hero-section";
import { MetricStrip } from "@/components/metric-strip";
import { ProductMap } from "@/components/product-map";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SupportingProject } from "@/components/supporting-project";
import { TossFitMatrix } from "@/components/toss-fit-matrix";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <MetricStrip />
        <ProductMap />
        <CaseStudio />
        <TossFitMatrix />
        <DarkTransition />
        <SupportingProject />
        <EngineeringSystemSection />
      </main>
      <SiteFooter />
    </>
  );
}
```

- [x] **Step 2: Update header navigation**

Replace `navItems` and actions in `src/components/site-header.tsx`:

```tsx
import { Github } from "lucide-react";
import { links } from "@/data/portfolio";

const navItems = [
  { href: "#siti", label: "SITI" },
  { href: "#cases", label: "Cases" },
  { href: "#fit", label: "Toss Fit" },
  { href: "#music-digging", label: "52!" },
  { href: "#archive", label: "Archive" },
];
```

The header action area must contain GitHub only:

```tsx
<div className="site-header__actions">
  <a
    className="icon-link"
    href={links.github}
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub 열기"
  >
    <Github size={18} strokeWidth={2.4} />
  </a>
</div>
```

- [x] **Step 3: Update archive-only footer**

Replace `src/components/site-footer.tsx` with:

```tsx
import { FileText, Github } from "lucide-react";
import { links } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="archive">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__eyebrow">Archive</p>
          <strong>Siyeol Lee · Frontend Developer</strong>
        </div>
        <div className="site-footer__links">
          <a className="icon-link" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub 열기">
            <Github size={18} strokeWidth={2.4} />
          </a>
          <a className="icon-link" href={links.resume} target="_blank" rel="noreferrer" aria-label="Resume 열기">
            <FileText size={18} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [x] **Step 4: Add dark transition section**

Create `src/components/dark-transition.tsx`:

```tsx
export function DarkTransition() {
  return (
    <section className="dark-transition" aria-label="SITI 정리">
      <div className="dark-transition__index">05</div>
      <div className="dark-transition__content">
        <p className="eyebrow eyebrow--dark">System Boundary</p>
        <h2>Screens are not isolated. They are contracts.</h2>
        <p>
          티켓 등록, 예매처 WebView, 운영 정책은 서로 다른 화면이 아니라 하나의
          제품 계약으로 연결되어 있었습니다.
        </p>
      </div>
    </section>
  );
}
```

- [x] **Step 5: Add engineering system section**

Create `src/components/engineering-system-section.tsx`:

```tsx
import { engineeringMethods } from "@/data/portfolio";

export function EngineeringSystemSection() {
  return (
    <section className="section indexed-section" id="engineering">
      <div className="section-index">07</div>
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
```

- [x] **Step 6: Run typecheck**

Run:

```bash
npm run typecheck
```

Expected: remaining errors should point only to sections not yet migrated.

---

### Task 4: Cover, Metrics, And SITI System

**Files:**
- Modify: `src/components/hero-section.tsx`
- Modify: `src/components/metric-strip.tsx`
- Modify: `src/components/product-map.tsx`

- [x] **Step 1: Convert hero to indexed cover and positioning**

Replace `src/components/hero-section.tsx` with:

```tsx
"use client";

import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section className="cover" id="top">
      <motion.div
        className="cover__title"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46 }}
      >
        <span>00</span>
        <h1>portfolio.</h1>
      </motion.div>

      <motion.div
        className="cover__identity"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.46, delay: 0.08 }}
      >
        <p>LEE SI YEOL</p>
        <p>FRONTEND DEVELOPER</p>
        <p>2025-2026</p>
      </motion.div>

      <motion.div
        className="cover__statement"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, delay: 0.14 }}
      >
        <p className="eyebrow">SITI · WebView · Internal Product</p>
        <h2>
          Frontend developer who built SITI across user web, mobile WebView,
          and internal operations.
        </h2>
        <p>
          사용자 제품, 앱 셸, 운영 도구를 하나의 프론트엔드 시스템으로 설계하고
          운영했습니다.
        </p>
      </motion.div>

      <div className="cover__label">PRODUCT SYSTEMS</div>
    </section>
  );
}
```

- [x] **Step 2: Convert metric strip to editorial line matrix**

Replace `src/components/metric-strip.tsx` with:

```tsx
import { metrics } from "@/data/portfolio";

export function MetricStrip() {
  return (
    <section className="metric-strip" aria-label="SITI 운영 성과">
      <div className="metric-strip__label">SITI Operating Signals</div>
      <div className="metric-strip__items">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <p className="metric-card__value">{metric.value}</p>
            <p className="metric-card__label">{metric.label}</p>
            <p className="metric-card__note">{metric.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [x] **Step 3: Convert ProductMap to SITI system section**

Replace `src/components/product-map.tsx` with:

```tsx
import { productSurfaces, sitiProject } from "@/data/portfolio";
import { StoreLink } from "./store-link";

export function ProductMap() {
  return (
    <section className="section indexed-section" id="siti">
      <div className="section-index">02</div>
      <div className="section__header section__header--with-actions">
        <div>
          <p className="eyebrow">SITI System</p>
          <div className="section-title-row">
            <h2>One product across user web, mobile WebView, and admin operations.</h2>
            <div className="store-link-group" aria-label="SITI 스토어 링크">
              {sitiProject.storeLinks.map((link) => (
                <StoreLink key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>
        <p>{sitiProject.description}</p>
      </div>

      <div className="surface-grid">
        {productSurfaces.map((surface) => (
          <article className="surface-panel" key={surface.id}>
            <span className="surface-panel__index">{surface.index}</span>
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
            <strong>{surface.tossSignal}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [x] **Step 4: Run typecheck**

Run:

```bash
npm run typecheck
```

Expected: errors should be limited to case, fit, or 52! components not yet migrated.

---

### Task 5: Case Index And Case Detail

**Files:**
- Modify: `src/components/case-studio.tsx`
- Modify: `src/components/case-detail-panel.tsx`
- Modify: `src/components/case-card.tsx`

- [x] **Step 1: Convert case cards to index buttons**

Replace `src/components/case-card.tsx` with:

```tsx
import { cn } from "@/lib/cn";
import type { CaseStudy } from "@/data/portfolio";

type CaseCardProps = {
  caseStudy: CaseStudy;
  active: boolean;
  onSelect: () => void;
};

export function CaseCard({ caseStudy, active, onSelect }: CaseCardProps) {
  return (
    <button
      className={cn("case-index-button", active && "case-index-button--active")}
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-controls="case-detail-panel"
    >
      <span>{caseStudy.index}</span>
      <strong>{caseStudy.title}</strong>
      <em>{caseStudy.tossSignal}</em>
    </button>
  );
}
```

- [x] **Step 2: Convert CaseStudio to indexed layout**

In `src/components/case-studio.tsx`, remove the `index` prop from `CaseCard`, change the section header copy, and wrap layout with `case-index-layout`:

```tsx
<section className="section indexed-section" id="cases">
  <div className="section-index">03</div>
  <div className="section__header">
    <div>
      <p className="eyebrow">SITI Case Index</p>
      <h2>문제, 판단, 구현, 결과가 면접 질문으로 바로 이어지게 구성합니다.</h2>
    </div>
    <p>
      케이스는 토스 공고의 고객 보이스, WebView, Internal Product, 개발환경
      개선 요구사항에 맞춰 정렬했습니다.
    </p>
  </div>
  <div className="case-index-layout">
    <div className="case-index-list" aria-label="대표 사례 선택">
      {caseStudies.map((caseStudy) => (
        <CaseCard
          key={caseStudy.id}
          caseStudy={caseStudy}
          active={caseStudy.id === activeId}
          onSelect={() => setActiveId(caseStudy.id)}
        />
      ))}
    </div>
    <div className="case-index-stage">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          <CaseDetailPanel caseStudy={activeCase} />
        </motion.div>
      </AnimatePresence>
    </div>
  </div>
</section>
```

- [x] **Step 3: Convert detail panel to interview evidence layout**

Replace `src/components/case-detail-panel.tsx` with:

```tsx
import type { CaseStudy } from "@/data/portfolio";
import { FlowDiagram } from "./flow-diagram";

type CaseDetailPanelProps = {
  caseStudy: CaseStudy;
};

export function CaseDetailPanel({ caseStudy }: CaseDetailPanelProps) {
  return (
    <article className="case-panel" id="case-detail-panel">
      <div className="case-panel__hero">
        <span>{caseStudy.index}</span>
        <div>
          <p className="case-panel__kicker">{caseStudy.tossSignal}</p>
          <h3>{caseStudy.title}</h3>
          <p className="case-panel__subtitle">{caseStudy.subtitle}</p>
        </div>
      </div>

      <div className="case-panel__grid">
        <div className="case-note">
          <strong>Problem</strong>
          <p>{caseStudy.problem}</p>
        </div>
        <div className="case-note">
          <strong>Why it mattered</strong>
          <p>{caseStudy.why}</p>
        </div>
        <div className="case-note case-note--wide">
          <strong>Judgment</strong>
          <p>{caseStudy.judgment}</p>
        </div>
      </div>

      <div className="case-panel__columns">
        <section className="case-panel__section">
          <h4>Implementation</h4>
          <ol className="number-list">
            {caseStudy.implementation.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>
        <section className="case-panel__section">
          <h4>Result</h4>
          <ul className="result-list">
            {caseStudy.result.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="case-panel__footer">
        <p>{caseStudy.publicBoundary}</p>
        <div className="tag-list">
          {caseStudy.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <FlowDiagram steps={caseStudy.flow} />
    </article>
  );
}
```

- [x] **Step 4: Run typecheck**

Run:

```bash
npm run typecheck
```

Expected: remaining errors should be related to Toss fit or 52! components if those are not migrated yet.

---

### Task 6: Toss Fit Matrix And 52! Section

**Files:**
- Modify: `src/components/toss-fit-matrix.tsx`
- Modify: `src/components/supporting-project.tsx`

- [x] **Step 1: Expand TossFitMatrix**

Replace `src/components/toss-fit-matrix.tsx` with:

```tsx
import { tossFitRows } from "@/data/portfolio";

export function TossFitMatrix() {
  return (
    <section className="section indexed-section" id="fit">
      <div className="section-index">04</div>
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
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{row.signal}</h3>
            <p>{row.tossRequirement}</p>
            <strong>{row.evidence}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [x] **Step 2: Convert SupportingProject to 52! section**

Replace `src/components/supporting-project.tsx` with:

```tsx
import Image from "next/image";
import { musicDiggingProject } from "@/data/portfolio";
import { StoreLink } from "./store-link";

export function SupportingProject() {
  return (
    <section className="music-section" id="music-digging">
      <div className="music-section__index">06</div>
      <div className="music-section__content">
        <div className="music-section__logo-row">
          <Image
            src="/music-digging/logo-52.png"
            width={220}
            height={220}
            alt="52!"
            className="music-section__logo"
          />
          <div className="store-link-group" aria-label="52! 스토어 링크">
            {musicDiggingProject.storeLinks.map((link) => (
              <StoreLink key={link.label} link={link} tone="dark" />
            ))}
          </div>
        </div>
        <p className="eyebrow eyebrow--dark">Music Digging</p>
        <h2>A music digging app built around clips, Apple Music, and native playback.</h2>
        <p>{musicDiggingProject.description}</p>
        <div className="music-section__grid">
          <article>
            <span>01</span>
            <strong>Apple Music-only MVP</strong>
            <p>Apple 로그인, Apple Music 권한, MusicKit 검색/재생/저장을 중심으로 구성했습니다.</p>
          </article>
          <article>
            <span>02</span>
            <strong>Clip feed and upload</strong>
            <p>세로형 클립 피드, 튜토리얼 업로드, 프로필 클립 그리드로 모바일 제품 흐름을 만들었습니다.</p>
          </article>
          <article>
            <span>03</span>
            <strong>Native and BFF contract</strong>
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
```

- [x] **Step 3: Run typecheck**

Run:

```bash
npm run typecheck
```

Expected: PASS.

---

### Task 7: Global Editorial Styling

**Files:**
- Modify: `src/app/globals.css`

- [x] **Step 1: Replace root tokens**

At the top of `src/app/globals.css`, use:

```css
:root {
  --font-sans: var(--font-pretendard), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --bg: #efeee9;
  --surface: #f7f6f1;
  --surface-strong: #ffffff;
  --ink: #171717;
  --ink-strong: #050505;
  --muted: #70706c;
  --muted-strong: #3f3f3b;
  --line: #c9c8c1;
  --line-strong: #171717;
  --dark: #111111;
  --dark-line: #2c2c2c;
  --dark-muted: #b9b9b0;
  --radius: 0;
  --container: 1180px;
}
```

- [x] **Step 2: Convert body and shared layout**

Use these shared rules:

```css
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  letter-spacing: 0;
}

main {
  overflow: clip;
}

.section,
.cover,
.metric-strip {
  width: min(100% - 32px, var(--container));
  margin: 0 auto;
}

.indexed-section {
  position: relative;
  display: grid;
  grid-template-columns: minmax(96px, 0.18fr) minmax(0, 1fr);
  gap: 36px;
}

.section-index {
  position: sticky;
  top: 92px;
  align-self: start;
  color: var(--ink-strong);
  font-size: clamp(76px, 11vw, 150px);
  font-weight: 950;
  line-height: 0.82;
}
```

- [x] **Step 3: Add store-link, cover, metric, surface, case, fit, music, engineering styles**

Implement the following class groups in `src/app/globals.css`:

```css
.store-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--line-strong);
  color: var(--ink);
  background: transparent;
}

.store-link:hover,
.store-link:focus-visible {
  background: var(--ink);
  color: #fff;
  outline: none;
}

.store-link--dark {
  border-color: #fff;
  color: #fff;
}

.store-link--dark:hover,
.store-link--dark:focus-visible {
  background: #fff;
  color: var(--dark);
}

.store-link-group {
  display: inline-flex;
  gap: 8px;
  flex-wrap: wrap;
}
```

Use these class names and baseline style rules for the remaining class groups:

```css
.cover {
  min-height: 92vh;
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(320px, 0.7fr);
  align-items: start;
  padding: 118px 0 42px;
  border-bottom: 1px solid var(--line);
}

.cover__title {
  max-width: 820px;
  font-size: clamp(72px, 13vw, 186px);
  font-weight: 950;
  line-height: 0.82;
  letter-spacing: 0;
  word-break: keep-all;
}

.cover__identity {
  min-height: 520px;
  display: grid;
  grid-template-rows: minmax(220px, 1fr) auto;
  border-left: 1px solid var(--line-strong);
}

.cover__statement {
  align-self: end;
  padding: 28px 0 0 28px;
  border-top: 1px solid var(--line-strong);
}

.cover__label {
  margin-top: auto;
  font-size: 18px;
  font-weight: 850;
  text-transform: uppercase;
}

.metric-strip {
  display: grid;
  grid-template-columns: minmax(180px, 0.3fr) minmax(0, 1fr);
  gap: 28px;
  padding: 26px 0;
  border-bottom: 1px solid var(--line);
}

.metric-strip__label {
  font-size: 13px;
  font-weight: 850;
  text-transform: uppercase;
}

.metric-strip__items {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-left: 1px solid var(--line);
}

.metric-card {
  min-height: 132px;
  padding: 0 18px;
  border-right: 1px solid var(--line);
}

.surface-grid,
.music-section__grid,
.method-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
}

.surface-panel,
.method-card {
  min-height: 360px;
  padding: 26px;
  background: var(--paper);
}

.surface-panel__index {
  display: block;
  margin-bottom: 64px;
  font-size: 52px;
  font-weight: 950;
  line-height: 0.9;
}

.surface-panel__name {
  margin-bottom: 12px;
  font-size: clamp(28px, 4vw, 54px);
  font-weight: 900;
}

.surface-panel__stack,
.surface-panel__description {
  color: var(--ink-muted);
}

.number-list {
  display: grid;
  gap: 10px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}

.case-index-layout {
  display: grid;
  grid-template-columns: minmax(280px, 0.38fr) minmax(0, 1fr);
  gap: 32px;
}

.case-index-list {
  display: grid;
  gap: 0;
  align-self: start;
  border-top: 1px solid var(--line);
}

.case-index-button {
  width: 100%;
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 16px;
  padding: 18px 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  color: var(--ink-muted);
  text-align: left;
  cursor: pointer;
}

.case-index-button--active {
  color: var(--ink);
}

.case-index-stage {
  min-width: 0;
}

.case-panel {
  border-top: 1px solid var(--line-strong);
}

.case-panel__hero {
  display: grid;
  grid-template-columns: minmax(120px, 0.22fr) minmax(0, 1fr);
  gap: 24px;
  padding: 24px 0 34px;
  border-bottom: 1px solid var(--line);
}

.case-panel__grid,
.case-panel__columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--line);
}

.case-note {
  min-height: 220px;
  padding: 22px;
  background: var(--paper);
}

.case-note--wide {
  grid-column: 1 / -1;
}

.case-panel__footer {
  padding: 22px 0 0;
  color: var(--ink-muted);
}

.fit-matrix {
  display: grid;
  border-top: 1px solid var(--line-strong);
}

.fit-row {
  display: grid;
  grid-template-columns: minmax(180px, 0.24fr) minmax(220px, 0.34fr) minmax(0, 1fr);
  gap: 24px;
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}

.dark-transition {
  min-height: 88vh;
  display: grid;
  grid-template-columns: minmax(120px, 0.22fr) minmax(0, 1fr);
  align-items: end;
  padding: 76px max(24px, calc((100vw - var(--container)) / 2)) 64px;
  background: var(--dark);
  color: #fff;
}

.dark-transition__index {
  font-size: clamp(86px, 15vw, 220px);
  font-weight: 950;
  line-height: 0.8;
}

.dark-transition__content {
  max-width: 760px;
}

.music-section {
  background: var(--dark);
  color: #fff;
}

.music-section__index {
  color: #fff;
}

.music-section__content {
  border-top: 1px solid rgba(255, 255, 255, 0.55);
}

.music-section__logo-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.music-section__logo {
  width: clamp(88px, 12vw, 148px);
  height: auto;
}
```

Keep the final implementation line-based, with minimal radius, black/white contrast, stable grid dimensions, `word-break: keep-all` for Korean headings, and no decorative gradient orbs.

- [x] **Step 4: Add responsive rules**

Add these media breakpoints:

```css
@media (max-width: 980px) {
  .site-header__nav {
    display: none;
  }

  .indexed-section {
    grid-template-columns: 1fr;
  }

  .section-index {
    position: static;
    font-size: clamp(44px, 12vw, 92px);
  }

  .surface-grid,
  .case-panel__columns,
  .music-section__grid,
  .method-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .section,
  .cover,
  .metric-strip {
    width: min(100% - 24px, var(--container));
  }

  .cover {
    min-height: auto;
    padding: 48px 0 72px;
  }

  .cover__title h1 {
    font-size: clamp(58px, 20vw, 92px);
  }

  .metric-strip__items,
  .fit-matrix {
    grid-template-columns: 1fr;
  }

  .music-section {
    padding: 72px 24px;
  }
}
```

- [x] **Step 5: Preserve reduced motion**

Keep the existing reduced-motion block and ensure it still appears at the end of `globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.001ms !important;
  }
}
```

- [x] **Step 6: Run build checks**

Run:

```bash
npm run typecheck
npm run lint
npm run build
```

Expected: all commands pass.

---

### Task 8: Visual Verification And Polish

**Files:**
- Modify: `src/app/globals.css` only if verification exposes layout defects.
- Modify: section components only if text overlap or link placement defects are found.

- [x] **Step 1: Start local dev server**

Run:

```bash
npm run dev
```

Expected: Next.js starts on `http://localhost:3000`. If port 3000 is occupied, use the printed alternate port.

- [x] **Step 2: Verify desktop viewport**

Open the local URL and inspect 1440px wide viewport. Required checks:

```text
00 Cover: portfolio. and identity line box are visible without overlap.
02 SITI: App Store and Google Play icon buttons are beside the SITI title area, not in the footer.
03 Cases: large section index and case detail panel fit without clipped text.
04 Toss Fit: every row shows signal, requirement, and evidence.
06 52!: 52! logo and App Store icon button are in the title/logo area.
08 Archive: no app store links appear in footer.
```

- [x] **Step 3: Verify mobile viewport**

Inspect 390px wide viewport. Required checks:

```text
Header does not overflow.
Large section numbers do not cover headings.
Store icon buttons wrap below app title/logo when needed.
Korean headings do not overflow their containers.
Dark sections have sufficient contrast.
```

- [x] **Step 4: Fix visual defects with minimal CSS**

If text overflows in buttons, use:

```css
overflow-wrap: anywhere;
min-width: 0;
```

If section numbers overlap content on mobile, reduce only mobile `.section-index` and `.music-section__index` font sizes.

- [x] **Step 5: Final verification commands**

Run:

```bash
npm run typecheck
npm run lint
npm run build
git diff --check
```

Expected: all commands pass and `git diff --check` reports no whitespace errors.

---

## Self-Review Checklist

- Spec coverage: Cover, Positioning, SITI System, Case Index, Toss Fit Matrix, Dark Transition, 52!, Engineering System, Archive are all assigned to tasks.
- Store link placement: SITI and 52! store links are rendered only beside each app title/logo area, not in footer or global header.
- Toss fit: Job posting requirements are represented by `tossFitRows`.
- Repo evidence: user-web, user-app, admin-web content is reflected in `productSurfaces`, `caseStudies`, and `engineeringMethods`.
- Accessibility: store links are icon-only but have `aria-label` and `title`.
- Reduced motion: existing reduced-motion behavior is preserved.
- Verification: typecheck, lint, build, visual desktop/mobile review, and `git diff --check` are required.
