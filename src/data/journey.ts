export type JourneyItem = {
  id: string;
  year: string;
  title: string;
  desc: string;
  tone: "brand" | "sand" | "white" | "outline";
  img: string;
};

export const journeyItems: JourneyItem[] = [
  {
    id: "assistive-tech",
    year: "2021.05–08",
    title: "시각장애인 소통 보조공학",
    desc: "앱과 점자 프린터를 연결해 채팅, 음성, 짧은 점자 메시지 출력을 구현. 공모전 최우수상.",
    tone: "brand",
    img: "/assets/cover/talk3_mb.png",
  },
  {
    id: "smart-bike",
    year: "2021.07–09",
    title: "스마트 자전거",
    desc: "GPS와 자석 센서 데이터를 실제 사용 가능한 위치·속도 정보로 보정. 캡스톤 장려상.",
    tone: "sand",
    img: "/assets/cover/notebook_mb.png",
  },
  {
    id: "yourssu",
    year: "2022.09–2026.02",
    title: "Yourssu iOS 개발팀",
    desc: "HIG, YDS, Storybook, SwiftUI, Tuist, Fastlane을 학습하며 운영 앱과 디자인 시스템을 다룸.",
    tone: "white",
    img: "/assets/cover/board_study_mb.png",
  },
  {
    id: "dodam",
    year: "2023.05–11",
    title: "DodamDodam",
    desc: "산후우울증과 정보 단절을 겪는 초보 임산부를 위한 명상·정책·병원 지도 서비스.",
    tone: "outline",
    img: "/assets/cover/headache_mb.png",
  },
  {
    id: "akkin",
    year: "2024.07–2025.01",
    title: "AKKIN / 아낀거지",
    desc: "자동 기록보다 직접 입력과 커뮤니티 인증으로 소비를 기억하게 만드는 절약 앱.",
    tone: "sand",
    img: "/assets/cover/people4_talk_2_mb.png",
  },
  {
    id: "odiga",
    year: "2024.12–2026.06",
    title: "JWMAP / 오늘 오디가?",
    desc: "개인 맛집 계정과 반복 추천 요청에서 출발한 직접 방문 기반 큐레이션 지도.",
    tone: "brand",
    img: "/assets/cover/talk_3people_mb.png",
  },
  {
    id: "nower",
    year: "2025.03–2026.06",
    title: "Nower",
    desc: "일정까지 남은 시간, 진행 중 일정, 회고, 출근 준비까지 다루는 일정 컴패니언.",
    tone: "white",
    img: "/assets/cover/pen_note_mb.png",
  },
  {
    id: "artner",
    year: "2025.04–2026.04",
    title: "Artner",
    desc: "작품 앞에서 생기는 질문을 AI 도슨트, 저장, 기록 흐름으로 연결한 감상 앱.",
    tone: "outline",
    img: "/assets/cover/man_study_mb.png",
  },
  {
    id: "roam",
    year: "2026.04–07",
    title: "HCI 칼리지 10기 → Roam",
    desc: "전시 탐색 문제를 AI 동행 서비스로 확장. 출시 후 직접 현장 검증을 준비 중.",
    tone: "sand",
    img: "/assets/cover/people4_talk_mb.png",
  },
  {
    id: "articket",
    year: "2026.05",
    title: "Startup DNA Hackathon",
    desc: "공연·페스티벌 정보 분산 문제를 하나의 사용자 여정으로 묶어 최우수상 수상.",
    tone: "brand",
    img: "/assets/cover/struggle_mb.png",
  },
];
