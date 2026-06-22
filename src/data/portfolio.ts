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
  subtitle: "대표 제품 한 줄 설명 Placeholder",
  description:
    "대표 제품의 사용자 화면, 모바일 앱 경험, 운영 도구를 어떤 관점으로 연결했는지 설명하는 Placeholder 문구입니다.",
  storeLinks: [
    { label: "SITI App Store", href: links.sitiAppStore, icon: "apple" },
    {
      label: "SITI Google Play",
      href: links.sitiGooglePlay,
      icon: "google-play",
    },
  ],
  tags: ["영역 1 Placeholder", "영역 2 Placeholder", "영역 3 Placeholder"],
};

export const musicDiggingProject: AppProject = {
  title: "52!",
  subtitle: "사이드 프로젝트 한 줄 설명 Placeholder",
  description:
    "사이드 프로젝트에서 다룬 모바일 경험, 외부 서비스 연동, 네이티브 경계 설계를 요약하는 Placeholder 문구입니다.",
  storeLinks: [
    { label: "52! App Store", href: links.musicDiggingAppStore, icon: "apple" },
  ],
  tags: ["기술 태그 1 Placeholder", "기술 태그 2 Placeholder", "기술 태그 3 Placeholder"],
};

export const metrics: Metric[] = [
  {
    label: "활성 지표 Placeholder",
    value: "00",
    note: "검토 후 실제 기준과 기간을 입력할 Placeholder입니다.",
  },
  {
    label: "사용자 지표 Placeholder",
    value: "00",
    note: "검토 후 사용자 규모를 입력할 Placeholder입니다.",
  },
  {
    label: "핵심 행동 지표 Placeholder",
    value: "00",
    note: "검토 후 핵심 행동 수치를 입력할 Placeholder입니다.",
  },
  {
    label: "전환 지표 Placeholder",
    value: "00",
    note: "검토 후 전환 또는 성공 기준을 입력할 Placeholder입니다.",
  },
  {
    label: "배포 지표 Placeholder",
    value: "00",
    note: "검토 후 스토어 또는 배포 성과를 입력할 Placeholder입니다.",
  },
];

export const productSurfaces: ProductSurface[] = [
  {
    id: "user-web",
    index: "01",
    name: "user-web",
    role: "사용자 웹의 핵심 역할을 설명하는 제목 Placeholder",
    stack: "사용자 웹 기술 스택 Placeholder",
    description:
      "사용자 웹에서 해결한 주요 흐름, 상태 관리, 화면 연결 방식을 요약하는 Placeholder 문구입니다.",
    responsibilities: [
      "사용자 문제를 화면 흐름으로 전환한 구현 내용 Placeholder",
      "폼 상태, 라우팅, 데이터 갱신 기준을 정리한 내용 Placeholder",
      "모바일 웹과 앱 연동 경계를 관리한 내용 Placeholder",
      "검증 또는 회귀 방지 기준을 정리한 내용 Placeholder",
    ],
    tossSignal: "지원 공고의 사용자 제품 경험과 연결되는 근거 Placeholder",
  },
  {
    id: "user-app",
    index: "02",
    name: "user-app",
    role: "모바일 앱 셸의 핵심 역할을 설명하는 제목 Placeholder",
    stack: "모바일 앱 기술 스택 Placeholder",
    description:
      "웹 화면을 앱 경험으로 제공하기 위해 정의한 이벤트, 라우트, 플랫폼 경계를 요약하는 Placeholder 문구입니다.",
    responsibilities: [
      "웹과 앱 사이 이벤트 계약을 정리한 내용 Placeholder",
      "세션, 화면 복귀, Safe Area 등 앱 환경 요소를 다룬 내용 Placeholder",
      "플랫폼별 예외 상황과 fallback을 처리한 내용 Placeholder",
      "스토어 배포 전 검증 기준을 정리한 내용 Placeholder",
    ],
    tossSignal: "지원 공고의 WebView 또는 앱 내 서비스 경험과 연결되는 근거 Placeholder",
  },
  {
    id: "admin-web",
    index: "03",
    name: "admin-web",
    role: "운영 어드민의 핵심 역할을 설명하는 제목 Placeholder",
    stack: "운영 어드민 기술 스택 Placeholder",
    description:
      "운영자가 정책과 데이터를 안전하게 관리하도록 설계한 화면 구조와 검증 흐름을 요약하는 Placeholder 문구입니다.",
    responsibilities: [
      "운영 정책 입력과 검증 흐름을 구현한 내용 Placeholder",
      "목록, 상세, 검색, 필터 패턴을 정리한 내용 Placeholder",
      "저장 이후 캐시와 화면 갱신 범위를 분리한 내용 Placeholder",
      "운영 실수를 줄이기 위한 UI 기준을 정리한 내용 Placeholder",
    ],
    tossSignal: "지원 공고의 데스크톱 또는 Internal Product 경험과 연결되는 근거 Placeholder",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "kopis",
    index: "01",
    title: "사용자 실패 복구 케이스 Placeholder",
    subtitle: "문제 발견부터 복구 가능한 흐름으로 전환한 내용을 입력할 Placeholder",
    summary:
      "외부 데이터 또는 사용자 입력 문제를 제품 흐름 안에서 해결한 과정을 요약하는 Placeholder 문구입니다.",
    tossSignal: "고객 보이스 기반 문제 해결 근거 Placeholder",
    problem:
      "사용자가 특정 단계에서 실패하거나 이탈하던 실제 문제를 입력할 Placeholder입니다.",
    why:
      "이 문제가 사용자 경험, 운영 비용, 제품 신뢰도에 어떤 영향을 줬는지 입력할 Placeholder입니다.",
    judgment:
      "여러 해결안 중 어떤 기준으로 접근 방식을 선택했는지 입력할 Placeholder입니다.",
    implementation: [
      "문제를 재현하고 유형을 분류한 과정 Placeholder",
      "사용자가 직접 복구할 수 있는 UI 흐름 구현 내용 Placeholder",
      "생성 또는 수정 결과를 상태와 목록에 반영한 내용 Placeholder",
      "예외 상태와 안내 문구를 정리한 내용 Placeholder",
      "운영 도구와 사용자 화면의 책임 경계를 맞춘 내용 Placeholder",
    ],
    result: [
      "실패 지점이 사용자 복구 경로로 전환된 결과 Placeholder",
      "여러 화면 또는 도구 사이의 식별 기준이 정리된 결과 Placeholder",
    ],
    publicBoundary:
      "공개 가능한 범위와 비공개로 둘 내부 정보를 구분하는 문구 Placeholder입니다.",
    tags: ["문제 발견 Placeholder", "상태 모델 Placeholder", "운영 경계 Placeholder"],
    flow: [
      { label: "문제", detail: "사용자 실패 상황 Placeholder" },
      { label: "판단", detail: "해결 방향 선택 기준 Placeholder" },
      { label: "구현", detail: "복구 흐름 구현 내용 Placeholder" },
      { label: "검증", detail: "결과 확인 방식 Placeholder" },
    ],
  },
  {
    id: "webview",
    index: "02",
    title: "WebView 앱 경험 케이스 Placeholder",
    subtitle: "웹과 앱의 책임 경계를 정리한 내용을 입력할 Placeholder",
    summary:
      "웹 화면을 앱 안에서 안정적으로 제공하기 위해 정의한 계약과 예외 처리를 요약하는 Placeholder 문구입니다.",
    tossSignal: "앱 내 WebView 서비스 구현 근거 Placeholder",
    problem:
      "웹과 앱이 상태를 다르게 해석해 발생한 문제를 입력할 Placeholder입니다.",
    why:
      "이 문제가 앱 사용성, 배포 안정성, 플랫폼별 회귀에 어떤 영향을 줬는지 입력할 Placeholder입니다.",
    judgment:
      "화면별 수정 대신 계약 단위로 정리하기로 판단한 이유를 입력할 Placeholder입니다.",
    implementation: [
      "WebView shell과 native route 구조를 정리한 내용 Placeholder",
      "앱 생명주기, 토큰, Safe Area 전달 흐름을 정리한 내용 Placeholder",
      "뒤로가기, 외부 URL, 플랫폼 fallback을 처리한 내용 Placeholder",
      "공유 상태와 앱 전용 상태를 분리한 내용 Placeholder",
    ],
    result: [
      "앱 내 웹 화면의 사용성과 배포 안정성을 높인 결과 Placeholder",
      "웹과 앱 연동을 계약 단위로 관리하게 된 결과 Placeholder",
    ],
    publicBoundary:
      "보안 정보와 내부 이벤트 payload를 공개하지 않는 설명 기준 Placeholder입니다.",
    tags: ["WebView Placeholder", "Bridge Placeholder", "Platform Placeholder"],
    flow: [
      { label: "웹", detail: "웹 화면 책임 Placeholder" },
      { label: "Bridge", detail: "이벤트 계약 Placeholder" },
      { label: "앱", detail: "네이티브 책임 Placeholder" },
      { label: "검증", detail: "스토어/플랫폼 검증 Placeholder" },
    ],
  },
  {
    id: "admin",
    index: "03",
    title: "운영 어드민 케이스 Placeholder",
    subtitle: "운영 정책이 사용자 화면에 반영되는 구조를 입력할 Placeholder",
    summary:
      "내부 운영 도구를 단순 CRUD가 아니라 제품 정책을 다루는 화면으로 설계한 과정을 요약하는 Placeholder 문구입니다.",
    tossSignal: "데스크톱/Internal Product 구축 근거 Placeholder",
    problem:
      "운영자가 직접 관리해야 했던 정책 또는 데이터 문제를 입력할 Placeholder입니다.",
    why:
      "운영 실수, 반영 지연, 사용자 혼란으로 이어질 수 있던 위험을 입력할 Placeholder입니다.",
    judgment:
      "폼, 서버 응답, 목록 갱신, 권한 또는 검증 범위를 함께 설계한 이유를 입력할 Placeholder입니다.",
    implementation: [
      "운영 정책 입력 화면을 구현한 내용 Placeholder",
      "목록/상세/검색/필터 패턴을 정리한 내용 Placeholder",
      "저장 이후 데이터 갱신 범위를 정리한 내용 Placeholder",
      "반복되는 운영 UI를 공통화한 내용 Placeholder",
    ],
    result: [
      "정책 변경이 사용자 화면에 안정적으로 반영된 결과 Placeholder",
      "운영 도구의 사용성과 변경 안정성이 개선된 결과 Placeholder",
    ],
    publicBoundary:
      "실제 관리자 데이터 대신 더미 데이터와 흐름만 보여준다는 설명 Placeholder입니다.",
    tags: ["Admin Placeholder", "Policy Placeholder", "MUI Placeholder"],
    flow: [
      { label: "입력", detail: "운영 정책 입력 Placeholder" },
      { label: "검증", detail: "폼/서버 검증 Placeholder" },
      { label: "갱신", detail: "목록/상세 갱신 Placeholder" },
      { label: "반영", detail: "사용자 화면 반영 Placeholder" },
    ],
  },
  {
    id: "pivot",
    index: "04",
    title: "제품 구조 재정의 케이스 Placeholder",
    subtitle: "제품 방향 변경에 맞춰 화면과 상태를 재구성한 내용을 입력할 Placeholder",
    summary:
      "제품 방향이 바뀌었을 때 기존 구현을 어떻게 재정렬했는지 요약하는 Placeholder 문구입니다.",
    tossSignal: "제품 성장 단계의 구조 재설계 근거 Placeholder",
    problem:
      "제품 방향 또는 핵심 여정이 변경되며 생긴 구조적 문제를 입력할 Placeholder입니다.",
    why:
      "기존 구조에 기능을 덧붙였을 때 생길 수 있던 변경 비용과 일관성 문제를 입력할 Placeholder입니다.",
    judgment:
      "기능 추가보다 먼저 사용자 여정과 책임 범위를 다시 정의해야 한다고 판단한 이유를 입력할 Placeholder입니다.",
    implementation: [
      "핵심 화면과 진입점을 새 제품 방향에 맞게 재구성한 내용 Placeholder",
      "라우트와 상태 전이 기준을 정리한 내용 Placeholder",
      "기존 데이터와 새 화면 흐름을 연결한 내용 Placeholder",
      "웹, 앱, 어드민의 책임 범위를 분리한 내용 Placeholder",
    ],
    result: [
      "제품 방향 변경 이후에도 운영 가능한 화면 구조를 확보한 결과 Placeholder",
      "상태와 라우트 기준이 정리되어 후속 변경 비용을 낮춘 결과 Placeholder",
    ],
    publicBoundary:
      "내부 의사결정 문서와 미공개 로드맵은 제외한다는 설명 Placeholder입니다.",
    tags: ["Product Placeholder", "Route Placeholder", "Ownership Placeholder"],
    flow: [
      { label: "기존 구조", detail: "변경 전 흐름 Placeholder" },
      { label: "전환", detail: "새 제품 방향 Placeholder" },
      { label: "재구성", detail: "라우트/상태 정리 Placeholder" },
      { label: "검증", detail: "운영 확인 기준 Placeholder" },
    ],
  },
  {
    id: "agent",
    index: "05",
    title: "프론트엔드 작업 환경 케이스 Placeholder",
    subtitle: "작업 접수부터 검증까지의 개발 흐름을 입력할 Placeholder",
    summary:
      "작업 요청, 영향 범위 판단, 구현, 검증, 알림을 추적 가능한 흐름으로 만든 내용을 요약하는 Placeholder 문구입니다.",
    tossSignal: "프론트엔드 개발환경 개선 근거 Placeholder",
    problem:
      "작업 요청과 변경 범위가 섞이며 발생한 병목 또는 리스크를 입력할 Placeholder입니다.",
    why:
      "이 병목이 품질, 리뷰, 배포 안정성에 어떤 영향을 줬는지 입력할 Placeholder입니다.",
    judgment:
      "자동화보다 먼저 통제 지점과 검증 기준을 정의해야 한다고 판단한 이유를 입력할 Placeholder입니다.",
    implementation: [
      "작업 접수와 큐잉 구조를 정리한 내용 Placeholder",
      "영향 레포와 실행 순서를 판정한 내용 Placeholder",
      "구현 승인 기준과 보류 기준을 정의한 내용 Placeholder",
      "CI, 리뷰, 알림 흐름을 연결한 내용 Placeholder",
    ],
    result: [
      "작업 흐름이 추적 가능해진 결과 Placeholder",
      "검증 기준과 리뷰 기록이 남도록 개선된 결과 Placeholder",
    ],
    publicBoundary:
      "민감한 인프라 설정과 토큰은 공개하지 않는다는 설명 Placeholder입니다.",
    tags: ["Workflow Placeholder", "CI Placeholder", "Review Placeholder"],
    flow: [
      { label: "접수", detail: "작업 요청 수집 Placeholder" },
      { label: "판정", detail: "영향 범위 판단 Placeholder" },
      { label: "구현", detail: "작업 실행 기준 Placeholder" },
      { label: "검증", detail: "CI/리뷰/알림 Placeholder" },
    ],
  },
];

export const tossFitRows: TossFitRow[] = [
  {
    signal: "WebView 경험 Placeholder",
    tossRequirement: "지원 공고의 앱 내 웹뷰 요구사항 Placeholder",
    evidence:
      "user-app과 user-web 사이의 이벤트, 라우트, fallback 계약을 어떻게 관리했는지 입력할 Placeholder입니다.",
  },
  {
    signal: "데스크톱 제품 Placeholder",
    tossRequirement: "지원 공고의 데스크톱 또는 Internal Product 요구사항 Placeholder",
    evidence:
      "admin-web에서 운영자가 사용하는 화면과 정책 반영 흐름을 어떻게 설계했는지 입력할 Placeholder입니다.",
  },
  {
    signal: "복잡도 추상화 Placeholder",
    tossRequirement: "지원 공고의 복잡한 요구사항 추상화 항목 Placeholder",
    evidence:
      "외부 데이터, 사용자 입력, 운영 정책을 어떤 기준으로 분해했는지 입력할 Placeholder입니다.",
  },
  {
    signal: "문제 발견 Placeholder",
    tossRequirement: "지원 공고의 주도적 문제 발견 항목 Placeholder",
    evidence:
      "사용자 피드백이나 로그에서 문제를 발견하고 해결안으로 연결한 내용을 입력할 Placeholder입니다.",
  },
  {
    signal: "개발환경 개선 Placeholder",
    tossRequirement: "지원 공고의 프론트엔드 개발환경 개선 항목 Placeholder",
    evidence:
      "작업 접수, 영향 범위 판단, 검증, 리뷰 흐름을 개선한 내용을 입력할 Placeholder입니다.",
  },
  {
    signal: "프론트엔드 기본기 Placeholder",
    tossRequirement: "지원 공고의 React, TypeScript, Next.js 요구사항 Placeholder",
    evidence:
      "실제 프로젝트에서 타입 모델, 상태 관리, 렌더링 구조를 어떻게 다뤘는지 입력할 Placeholder입니다.",
  },
];

export const engineeringMethods: EngineeringMethod[] = [
  {
    title: "Correctness Placeholder",
    description: "사용자 흐름의 실패 지점을 어떻게 줄였는지 입력할 Placeholder입니다.",
    evidence: "상태 모델, 라우트, 폼 검증 근거 Placeholder",
  },
  {
    title: "Operation Placeholder",
    description: "운영 정책과 사용자 화면 반영 범위를 어떻게 관리했는지 입력할 Placeholder입니다.",
    evidence: "어드민 화면, 저장 흐름, 캐시 갱신 근거 Placeholder",
  },
  {
    title: "Mobile Boundary Placeholder",
    description:
      "웹과 앱의 공유 상태, 앱 전용 상태, 플랫폼 예외를 어떻게 나눴는지 입력할 Placeholder입니다.",
    evidence: "WebView, native route, bridge 근거 Placeholder",
  },
  {
    title: "Quality Loop Placeholder",
    description:
      "작업 접수부터 검증과 리뷰까지 어떤 품질 루프를 만들었는지 입력할 Placeholder입니다.",
    evidence: "CI, 리뷰, 알림, 배포 확인 근거 Placeholder",
  },
];
