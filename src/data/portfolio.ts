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
    {
      label: "SITI Google Play",
      href: links.sitiGooglePlay,
      icon: "google-play",
    },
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

export const metrics: Metric[] = [
  {
    label: "MAU",
    value: "1K",
    note: "운영 중인 SITI 앱 기준",
  },
  {
    label: "누적 가입자",
    value: "2.3K+",
    note: "CSV 기준 반올림",
  },
  {
    label: "티켓 등록",
    value: "15K+",
    note: "직접 등록과 예매내역 기반 등록 포함",
  },
  {
    label: "예매 인증",
    value: "9.7K+",
    note: "외부 예매내역 인증 흐름",
  },
  {
    label: "다운로드",
    value: "2.7K+",
    note: "App Store, Google Play 운영",
  },
];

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

export const caseStudies: CaseStudy[] = [
  {
    id: "kopis",
    index: "01",
    title: "KOPIS 회차 불일치 해결",
    subtitle: "VOC에서 등록 실패 원인을 찾고, 복구 가능한 티켓 등록 흐름으로 전환",
    summary:
      "공공 공연 데이터에 회차가 없거나 시간이 다른 문제를 사용자가 직접 복구할 수 있는 흐름으로 바꿨습니다.",
    tossSignal: "고객 보이스 기반 제품 완성도 개선",
    problem:
      "사용자는 공연을 찾았지만 회차가 없거나 시간이 달라 티켓 등록을 완료하지 못했습니다.",
    why:
      "이 문제를 문의로만 처리하면 등록 흐름이 끊기고, 운영자는 같은 유형의 데이터를 반복 보정해야 했습니다.",
    judgment:
      "외부 원천 데이터를 완벽하게 맞추는 것보다, 사용자가 선택한 공연 안에서 회차를 직접 생성하고 즉시 등록을 이어갈 수 있게 하는 편이 제품 경험과 운영 비용 모두에 유리하다고 판단했습니다.",
    implementation: [
      "VOC 145건을 분류해 날짜/회차, 예매 인식, 공연 정보 누락 유형을 확인",
      "회차 직접 추가 바텀시트와 시간 선택 흐름 구현",
      "생성 직후 신규 회차를 폼 상태에 반영하고 목록 갱신",
      "외부 연동 회차와 수동 생성 회차가 섞이지 않도록 출처별 라벨과 실패 안내 정리",
      "내부 운영 어드민에서 출처별 회차를 관리할 수 있게 정책 UI 반영",
    ],
    result: [
      "외부 데이터 불일치가 티켓 등록 실패로 끝나지 않도록 사용자 복구 경로 제공",
      "사용자 웹 티켓북, 예매내역 불러오기, 내부 어드민 회차 관리 간 식별 기준 정리",
    ],
    publicBoundary:
      "실제 API path, 내부 식별자, 관리자 데이터는 공개하지 않고 회차 상태와 책임 경계만 설명합니다.",
    tags: ["VOC", "KOPIS", "상태 모델", "API 계약", "운영 어드민"],
    flow: [
      { label: "VOC", detail: "회차가 없어요 / 시간이 달라요" },
      { label: "문제 분류", detail: "공연은 있으나 회차가 불일치" },
      { label: "직접 생성", detail: "선택 공연 안에서 회차 추가" },
      { label: "등록 완료", detail: "생성 직후 티켓 등록 흐름 유지" },
    ],
  },
  {
    id: "webview",
    index: "02",
    title: "React Native WebView 앱 셸",
    subtitle: "웹 화면을 네이티브 앱 경험으로 안정화",
    summary:
      "WebView, 네이티브 라우트, Safe Area, 토큰 전달, 뒤로가기 처리를 기능이 아니라 계약 단위로 관리했습니다.",
    tossSignal: "토스앱 내 WebView 서비스 구현",
    problem:
      "WebView 기반 앱에서 웹과 앱이 화면 상태를 다르게 해석하면 탭 전환, 뒤로가기, 세션, 외부 URL 문제가 플랫폼별로 반복됩니다.",
    why:
      "SITI는 사용자 웹 기능을 앱으로 제공해야 했기 때문에, 작은 이벤트 불일치도 앱스토어/플레이스토어 운영 리스크로 이어질 수 있었습니다.",
    judgment:
      "개별 버그를 화면별로 patch하는 대신 route, event, permission, fallback을 명시적인 웹-앱 연동 계약으로 관리하는 편이 회귀 위험을 줄인다고 판단했습니다.",
    implementation: [
      "React Native WebView shell, native route, tab 상태, message handler 구조 개선",
      "app-loaded, foreground, token pass, Safe Area 전달 흐름 정리",
      "Android 시스템 뒤로가기와 외부 URL fallback 처리",
      "모바일 웹과 네이티브 앱이 공유할 상태와 앱 전용 상태 분리",
    ],
    result: [
      "WebView 기반 서비스를 App Store와 Google Play에 배포 가능한 앱 경험으로 안정화",
      "React Native와 WebView 연동을 기능 단위가 아니라 계약 단위로 관리하는 기준 정립",
    ],
    publicBoundary:
      "보안 토큰의 저장 방식과 내부 이벤트 payload는 공개하지 않고, 전달 책임과 예외 처리 기준만 설명합니다.",
    tags: ["React Native", "WebView", "Bridge", "Safe Area", "Token Pass"],
    flow: [
      { label: "사용자 웹", detail: "라우트와 화면 상태" },
      { label: "Bridge", detail: "이벤트, 권한, fallback 계약" },
      { label: "앱 셸", detail: "네이티브 전환과 플랫폼 제어" },
      { label: "스토어 배포", detail: "iOS / Android 운영" },
    ],
  },
  {
    id: "admin",
    index: "03",
    title: "내부 운영 어드민",
    subtitle: "정책 변경이 사용자 화면에 안전하게 반영되는 운영 제품",
    summary:
      "단순 CRUD가 아니라 사용자 서비스 정책을 조정하는 인터널 제품으로 내부 운영 어드민을 설계했습니다.",
    tossSignal: "데스크톱/Internal Product 구축",
    problem:
      "공연, 회차, 주문, 발권, 회원, 콘텐츠, 커뮤니티 정책이 늘어나면서 운영자가 개발자 의존 없이 관리할 수 있는 도구가 필요했습니다.",
    why:
      "운영 정책이 사용자 화면에 늦게 반영되거나 목록/상세 상태가 어긋나면 운영 실수와 사용자 혼란이 함께 커집니다.",
    judgment:
      "관리 화면을 데이터 입력 폼으로만 보지 않고, 서버 응답 타입, 폼 상태, 목록 표시, 캐시 갱신 범위를 함께 설계해야 안전하다고 판단했습니다.",
    implementation: [
      "공연/회차, 좌석/가격/할인, 주문/발권, 회원/신고 기능 구현",
      "공지, 이벤트, 배너, 매거진, 커뮤니티 채널 관리 기능 구현",
      "Server Actions 기반 저장과 revalidatePath 갱신 범위 정리",
      "폼, 테이블, 상태 태그, 검색/필터/페이지네이션 패턴 공통화",
    ],
    result: [
      "정책 변경이 사용자 화면에 일관되게 반영되는 내부 운영 도구 구축",
      "운영 도구를 사용자 서비스 정책을 안전하게 반영하는 제품으로 설계",
    ],
    publicBoundary:
      "실제 관리자 화면 데이터는 공개하지 않고, 더미 데이터 기반 UI와 정책 반영 흐름만 보여줍니다.",
    tags: ["Internal Product", "Next.js", "Server Actions", "MUI", "운영 정책"],
    flow: [
      { label: "정책 입력", detail: "운영자가 회차/콘텐츠 정책 조정" },
      { label: "검증/저장", detail: "폼 상태와 서버 액션 경계" },
      { label: "갱신", detail: "목록/상세 캐시 범위 분리" },
      { label: "반영", detail: "사용자 화면 정책 일관성 확보" },
    ],
  },
  {
    id: "pivot",
    index: "04",
    title: "제품 피벗 대응",
    subtitle: "예매 중심 제품을 기록/공유 중심 서비스로 재구성",
    summary:
      "기존 구현을 버리지 않고 라우트, 진입점, 상태 전이, 웹/앱/어드민 책임 범위를 다시 정리했습니다.",
    tossSignal: "성숙한 서비스로 성장시키는 제품 구조 재설계",
    problem:
      "2025.03~2025.11 티켓 예매 중심 1차 개발 후, 제품 방향이 티켓북/커뮤니티/미디어 보관함 중심으로 전면 개편되었습니다.",
    why:
      "예매 중심 화면에 기능을 덧붙이면 등록, 인증, 보관, 공유 흐름이 서로 다른 기준으로 분산될 수 있었습니다.",
    judgment:
      "기능 추가보다 먼저 사용자 여정과 클라이언트별 책임 범위를 다시 정의해야 이후 변경 비용을 낮출 수 있다고 판단했습니다.",
    implementation: [
      "티켓 예매 중심 화면을 티켓북/커뮤니티/미디어 보관함 중심 MVP로 재구성",
      "티켓 등록, 예매내역 불러오기, 예매인증, 보관함/커뮤니티 진입점을 라우트 기준으로 정리",
      "기존 티켓 데이터와 신규 화면 흐름이 이어지도록 상태 전이와 화면 전환 구조 정리",
      "사용자 웹, 앱 셸, 내부 운영 어드민의 책임을 분리",
    ],
    result: [
      "MAU 1K, 가입자 2.3K+, 티켓 등록 15K+ 규모의 운영 서비스로 출시",
      "예매 앱에서 티켓 기록/커뮤니티 중심 서비스로 전환 가능한 화면·상태 구조 확보",
    ],
    publicBoundary:
      "제품 내부 의사결정 문서나 미공개 로드맵은 공개하지 않고, 구현 책임과 구조 재정의만 설명합니다.",
    tags: ["0 to 1", "Product Pivot", "Route", "State Transition", "Ownership"],
    flow: [
      { label: "예매 중심", detail: "1차 개발 완료" },
      { label: "피벗", detail: "티켓북/커뮤니티 중심" },
      { label: "재구성", detail: "라우트와 상태 전이 정리" },
      { label: "운영", detail: "VOC 기반 기능 개선" },
    ],
  },
  {
    id: "agent",
    index: "05",
    title: "FE Agent 작업 환경",
    subtitle: "Jira 티켓을 검증 가능한 draft PR 흐름으로 전환",
    summary:
      "Jira, Lambda/SQS, EC2 runner, Codex Cloud, GitHub Actions, Slack을 연결해 프론트엔드 작업 흐름을 통제 가능하게 만들었습니다.",
    tossSignal: "프론트엔드 개발환경과 검증 흐름 개선",
    problem:
      "소규모 팀에서 Jira 티켓, Slack 요청, VOC, 웹/앱/어드민 변경이 섞이면 영향 범위 판정과 검증 기준 관리가 병목이 됩니다.",
    why:
      "AI가 코드를 바로 수정하는 구조는 WebView-네이티브 연동, API 계약, 운영 정책 변경에서 오히려 리스크가 커질 수 있습니다.",
    judgment:
      "자동 구현보다 먼저 작업 접수, 영향 범위 판정, 보류 사유, 검증 기준, draft PR, 리뷰/알림 기록을 남기는 흐름이 필요하다고 판단했습니다.",
    implementation: [
      "Jira Automation, API Gateway/Lambda, SQS, EC2 trusted runner, Codex Cloud를 연결",
      "기준 레포, 영향 레포, 실행 순서, 구현 가능 여부, 보류 사유, 검증 기준을 먼저 기록",
      "구현 승인 label이 있는 low-risk 작업만 repo별 구현 task와 draft PR로 연결",
      "GitHub Actions validation과 Jira/Slack/PR 알림 흐름 연결",
    ],
    result: [
      "2026.05.10 이후 회차/티켓 정책 등 비즈니스 로직 티켓 10건에 적용",
      "운영 배포까지 추적하며 영향 판정, draft PR, 리뷰/알림 기록을 남기는 방식으로 운영",
    ],
    publicBoundary:
      "AWS 리소스의 민감한 설정, 토큰, private runner 세부값은 공개하지 않고 작업 제어 흐름만 설명합니다.",
    tags: ["Jira", "Lambda/SQS", "EC2 Runner", "Codex Cloud", "GitHub Actions"],
    flow: [
      { label: "Jira", detail: "티켓 상태와 label" },
      { label: "Queue", detail: "Lambda/SQS로 작업 접수" },
      { label: "Runner", detail: "영향 범위와 보류 기준 판정" },
      { label: "PR", detail: "draft PR, Actions, Slack 알림" },
    ],
  },
];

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
