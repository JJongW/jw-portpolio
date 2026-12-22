// 케이스 페이지에 쓰는 제품 화면. 2026-12-22에 공개 데모에서 캡처했다.
import hatchHome from "../assets/cases/hatch-home.jpg";
import hatchIdea from "../assets/cases/hatch-idea.jpg";
import hatchFlow from "../assets/cases/hatch-flow.jpg";
import lo1 from "../assets/cases/lastone-1.jpg";
import lo2 from "../assets/cases/lastone-2.jpg";
import lo3 from "../assets/cases/lastone-3.jpg";
import lo4 from "../assets/cases/lastone-4.jpg";

export type Shot = { src: string; caption: string };
export type CaseMedia = { kind: "desktop" | "phone"; hero: Shot; gallery: Shot[] };

export const caseMedia: Record<string, CaseMedia> = {
  hatch: {
    kind: "desktop",
    hero: { src: hatchIdea, caption: "아이디어 하나에 문서, 확인 질문, 근거, 결정이 함께 모입니다." },
    gallery: [
      { src: hatchHome, caption: "아이디어 한 줄에서 시작합니다." },
      { src: hatchFlow, caption: "읽기 전용 데모에서는 흐름 7단계를 체험합니다." },
    ],
  },
  lastone: {
    kind: "phone",
    hero: { src: lo2, caption: "내 인물 카드는 나만 봅니다." },
    gallery: [
      { src: lo1, caption: "4~6명이 한자리에 모여 각자 폰으로." },
      { src: lo3, caption: "라운드마다 단서가 옵니다." },
      { src: lo4, caption: "범인을 투표로 고릅니다." },
    ],
  },
};
