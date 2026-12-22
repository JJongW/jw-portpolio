export type WorkItem = {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  tone: "sand" | "brand" | "white" | "outline";
  meta: string;
  linkLabel: string;
  linkHref: string;
  // 있으면 카드가 사이트 안 케이스 페이지(/case/:caseId)로 연결된다.
  // 나머지 6개 프로젝트도 케이스를 쓰면 여기에 caseId를 붙인다.
  caseId?: string;
};

export const workItems: WorkItem[] = [
  {
    id: "hatch",
    kicker: "01 — 부트캠프 1차",
    title: "Hatch",
    desc: "흩어진 기획 근거를 한곳에 모으는 PO 판단 도구. AI가 모르는 것을 지어내지 않고 [확인 필요]로 남기게 했습니다.",
    tone: "brand",
    meta: "PO · AI 협업 · Next.js",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/hatch",
    caseId: "hatch",
  },
  {
    id: "lastone",
    kicker: "02 — 부트캠프 2차",
    title: "LAST ONE",
    desc: "친구 4~6명이 한자리에서 각자 폰으로 하는 즉흥 추리극. 5명 팀의 PO로 기획, 시나리오, 소리를 맡았습니다.",
    tone: "sand",
    meta: "PO · 팀 프로젝트 · Supabase",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/lastone",
    caseId: "lastone",
  },
  {
    id: "roam",
    kicker: "03 — 대표 프로젝트",
    title: "Roam",
    desc: "전시 방문 전·중·후의 선택과 회고를 AI 동행 경험으로 연결한 서비스. 현재 직접 현장 사용성을 테스트하며 검증을 준비 중입니다.",
    tone: "sand",
    meta: "UX 기획 · Full-stack · AI",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/roam",
    caseId: "roam",
  },
  {
    id: "articket",
    kicker: "04 — 해커톤",
    title: "Articket",
    desc: "흩어진 공연 정보를 아티스트 기준으로 모은 서비스.",
    tone: "white",
    meta: "iOS · Gemini · 최우수상",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/articket",
    caseId: "articket",
  },
  {
    id: "artner",
    kicker: "05 — 감상 경험",
    title: "Artner",
    desc: "기존 도슨트의 접근성과 기록성 부족을 AI 채팅, 사진 기반 진입, 오디오 도슨트, 하이라이트 저장으로 풀어낸 iOS 앱.",
    tone: "brand",
    meta: "iOS · AI Docent",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/artner",
    caseId: "artner",
  },
  {
    id: "odiga",
    kicker: "06 — 큐레이션",
    title: "오늘 오디가?",
    desc: "직접 가본 맛집·카페·볼거리를 바탕으로, 주변 사람들의 반복적인 장소 추천 요청을 지도와 AI 추천으로 바꾼 서비스.",
    tone: "white",
    meta: "React · Supabase · Gemini",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/odiga",
    caseId: "odiga",
  },
  {
    id: "nower",
    kicker: "07 — 현재의 삶",
    title: "Nower",
    desc: "Now와 -er를 합친 일정 컴패니언. 남은 시간, 진행 중 일정, 출근 준비, 하루 회고를 통해 현재에 집중하도록 돕습니다.",
    tone: "outline",
    meta: "iOS · macOS · iCloud",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/nower",
    caseId: "nower",
  },
  {
    id: "akkin",
    kicker: "08 — 행동 변화",
    title: "아낀거지",
    desc: "지금 사도 되는지 판정해 주는 소비 습관 앱. 수동 기록, 저금통, 챌린지, 커뮤니티 인증으로 시작해 2026년에 리브랜딩하고 출시했습니다.",
    tone: "sand",
    meta: "iOS · Finance UX",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/akkin",
    caseId: "akkin",
  },
  {
    id: "dodam",
    kicker: "09 — 정보 연결",
    title: "DodamDodam",
    desc: "산후우울증과 정보 단절을 겪는 초보 임산부에게 명상, 정책, 주요 연락처, 병원 지도를 연결한 지원 서비스.",
    tone: "white",
    meta: "iOS · UX 기획",
    linkLabel: "케이스 보기 →",
    linkHref: "/case/dodam",
    caseId: "dodam",
  },
];
