export type WorkItem = {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  tone: "sand" | "brand" | "white" | "outline";
  meta: string;
  linkLabel: string;
  linkHref: string;
};

export const workItems: WorkItem[] = [
  {
    id: "roam",
    kicker: "01 — 대표 프로젝트",
    title: "Roam",
    desc: "전시 방문 전·중·후의 선택과 회고를 AI 동행 경험으로 연결한 서비스. 현재 직접 현장 사용성을 테스트하며 검증을 준비 중입니다.",
    tone: "sand",
    meta: "UX 기획 · Full-stack · AI",
    linkLabel: "roam.ai.kr ↗",
    linkHref: "https://roam.ai.kr",
  },
  {
    id: "artner",
    kicker: "02 — 감상 경험",
    title: "Artner",
    desc: "기존 도슨트의 접근성과 기록성 부족을 AI 채팅, 사진 기반 진입, 오디오 도슨트, 하이라이트 저장으로 풀어낸 iOS 앱.",
    tone: "brand",
    meta: "iOS · AI Docent",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "odiga",
    kicker: "03 — 큐레이션",
    title: "오늘 오디가?",
    desc: "직접 가본 맛집·카페·볼거리를 바탕으로, 주변 사람들의 반복적인 장소 추천 요청을 지도와 AI 추천으로 바꾼 서비스.",
    tone: "white",
    meta: "React · Supabase · Gemini",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "nower",
    kicker: "04 — 현재의 삶",
    title: "Nower",
    desc: "Now와 -er를 합친 일정 컴패니언. 남은 시간, 진행 중 일정, 출근 준비, 하루 회고를 통해 현재에 집중하도록 돕습니다.",
    tone: "outline",
    meta: "iOS · macOS · iCloud",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW/Nower",
  },
  {
    id: "akkin",
    kicker: "05 — 행동 변화",
    title: "아낀거지",
    desc: "자동 지출 기록이 놓치는 소비 인식을 수동 기록, 절약 금액, 저금통, 챌린지, 커뮤니티 인증으로 다시 붙잡은 앱.",
    tone: "sand",
    meta: "iOS · Finance UX",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "dodam",
    kicker: "06 — 정보 연결",
    title: "DodamDodam",
    desc: "산후우울증과 정보 단절을 겪는 초보 임산부에게 명상, 정책, 주요 연락처, 병원 지도를 연결한 지원 서비스.",
    tone: "white",
    meta: "iOS · UX 기획",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
];
