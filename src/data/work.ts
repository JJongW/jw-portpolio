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
    kicker: "01 — LIVE",
    title: "Roam",
    desc: "전시·박람회 AI 관람 동행자. 풀스택 단독 개발.",
    tone: "sand",
    meta: "Next.js · Supabase",
    linkLabel: "roam.ai.kr ↗",
    linkHref: "https://roam.ai.kr",
  },
  {
    id: "articket",
    kicker: "02 — iOS",
    title: "Articket",
    desc: "공연·티켓 발견 & 예매 앱. Clean Architecture.",
    tone: "brand",
    meta: "Swift · UIKit",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "odiga",
    kicker: "03 — WEB",
    title: "오디가",
    desc: "큐레이션 지도 + AI 추천.",
    tone: "white",
    meta: "React",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW",
  },
  {
    id: "nower",
    kicker: "04 — iOS/macOS",
    title: "Nower",
    desc: "캘린더·투두. iCloud 동기화.",
    tone: "outline",
    meta: "SwiftUI",
    linkLabel: "GitHub ↗",
    linkHref: "https://github.com/JJongW/Nower",
  },
];
