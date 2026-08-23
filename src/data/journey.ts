export type JourneyItem = {
  id: string;
  year: string;
  title: string;
  desc: string;
  tone: "brand" | "sand" | "white" | "outline";
};

export const journeyItems: JourneyItem[] = [
  {
    id: "exhibition",
    year: "2020–2024",
    title: "전자전시회 · 하드웨어 + SW",
    desc: "무인 QR 사물함, 자동 서빙 로봇 제작.",
    tone: "brand",
  },
  {
    id: "youersu",
    year: "2022–2026",
    title: "유어슈 · iOS 개발팀",
    desc: "MVC → MVVM-Clean 전환. RxSwift·SwiftUI·Tuist.",
    tone: "sand",
  },
  {
    id: "hackathon",
    year: "2026.05",
    title: "Startup DNA Hackathon 최우수상",
    desc: "이후 Articket으로 이어졌다.",
    tone: "white",
  },
  {
    id: "roam-launch",
    year: "2026",
    title: "HCI 칼리지 10기 → Roam 출시",
    desc: "문제 정의부터 구현·운영까지.",
    tone: "outline",
  },
];
