// 케이스 페이지에 쓰는 제품 화면. 2026-12-22에 공개 데모에서 캡처했다.
import hatchHome from "../assets/cases/hatch-home.jpg";
import hatchIdea from "../assets/cases/hatch-idea.jpg";
import hatchFlow from "../assets/cases/hatch-flow.jpg";
import lo1 from "../assets/cases/lastone-1.jpg";
import lo2 from "../assets/cases/lastone-2.jpg";
import lo3 from "../assets/cases/lastone-3.jpg";
import lo4 from "../assets/cases/lastone-4.jpg";

import roam1 from "../assets/cases/roam-1.jpg";
import roam2 from "../assets/cases/roam-2.jpg";
import roam3 from "../assets/cases/roam-3.jpg";
import articket1 from "../assets/cases/articket-1.jpg";
import articket2 from "../assets/cases/articket-2.jpg";
import articket3 from "../assets/cases/articket-3.jpg";
import dodam1 from "../assets/cases/dodam-1.jpg";
import dodam2 from "../assets/cases/dodam-2.jpg";
import dodam3 from "../assets/cases/dodam-3.jpg";
import odiga1 from "../assets/cases/odiga-1.jpg";
import odiga2 from "../assets/cases/odiga-2.jpg";
import nower1 from "../assets/cases/nower-1.jpg";
import nower2 from "../assets/cases/nower-2.jpg";
import nower3 from "../assets/cases/nower-3.jpg";
import nower4 from "../assets/cases/nower-4.jpg";
import akkin1 from "../assets/cases/akkin-1.jpg";
import akkin2 from "../assets/cases/akkin-2.jpg";
import akkin3 from "../assets/cases/akkin-3.jpg";
import akkin4 from "../assets/cases/akkin-4.jpg";

import artner1 from "../assets/cases/artner-1.jpg";
import artner2 from "../assets/cases/artner-2.jpg";
import artner3 from "../assets/cases/artner-3.jpg";
import artner4 from "../assets/cases/artner-4.jpg";
import artner5 from "../assets/cases/artner-5.jpg";

export type Shot = { src: string; caption: string };
export type CaseMedia = { kind: "desktop" | "phone" | "framed"; hero: Shot; gallery: Shot[] };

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
  roam: {
    kind: "framed",
    hero: { src: roam1, caption: "지도에서 다녀온 부스와 반응을 확인합니다." },
    gallery: [
      { src: roam3, caption: "입장하면 무엇부터 할지 묻습니다." },
      { src: roam2, caption: "Romi가 고른 부스와 이유를 보여 줍니다." },
      { src: roam1, caption: "방문 체크와 메모를 남깁니다." },
    ],
  },
  articket: {
    kind: "framed",
    hero: { src: articket3, caption: "공연 정보와 예매처를 한 화면에서 봅니다." },
    gallery: [
      { src: articket1, caption: "내 예매 현황" },
      { src: articket2, caption: "올해 본 공연" },
      { src: articket3, caption: "예매처로 바로 이동합니다." },
    ],
  },
  dodam: {
    kind: "framed",
    hero: { src: dodam1, caption: "첫 화면에서 마음 돌봄 콘텐츠로 바로 갑니다." },
    gallery: [
      { src: dodam1, caption: "마음 돌봄" },
      { src: dodam2, caption: "명상 안내" },
      { src: dodam3, caption: "산후의 변화를 다루는 콘텐츠" },
    ],
  },
  odiga: {
    kind: "desktop",
    hero: { src: odiga2, caption: "지역이나 상황을 한 줄로 적습니다." },
    gallery: [
      { src: odiga1, caption: "추천 한 곳과 이유, 지도를 함께 보여 줍니다." },
      { src: odiga2, caption: "첫 화면" },
    ],
  },
  nower: {
    kind: "framed",
    hero: { src: nower3, caption: "한 달 일정을 한눈에 봅니다." },
    gallery: [
      { src: nower1, caption: "한 달 보기" },
      { src: nower2, caption: "일정 입력과 알림" },
      { src: nower4, caption: "지난 일정 검색" },
    ],
  },
  akkin: {
    kind: "framed",
    hero: { src: akkin3, caption: "\"사도 돼?\"에 카드로 답합니다." },
    gallery: [
      { src: akkin1, caption: "쇼핑 앱을 열면 먼저 물어봅니다." },
      { src: akkin2, caption: "여러 번 열수록 색이 진해집니다." },
      { src: akkin4, caption: "참은 돈이 저금통에 쌓입니다." },
    ],
  },
  artner: {
    kind: "framed",
    hero: { src: artner5, caption: "해설을 들으며 남기고 싶은 문장에 표시합니다." },
    gallery: [
      { src: artner1, caption: "피드에서 전시와 도슨트를 찾습니다." },
      { src: artner2, caption: "카메라로 작품을 찍어 들어갑니다." },
      { src: artner3, caption: "작가나 작품 이름을 적어 묻습니다." },
      { src: artner4, caption: "해설을 듣고 읽습니다." },
    ],
  },
};
