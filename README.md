# jw_portpolio — 신종원 포트폴리오 작업

이 폴더는 신종원(JJongW)의 **개인 브랜드 포트폴리오 사이트**와 그에 딸린 **에셋 생성 파이프라인 · 글 · 홍보물**을 모아둔 작업 공간이다.

---

## AI 사용 지도

| 부분 | 만든 도구 | 쓴 프롬프트 · 스킬 | 사람이 결정한 것 |
| --- | --- | --- | --- |
| 첫 화면 | Claude Code, Aside | design-taste-frontend, 참고 사이트를 주고 고치기 | 한 줄 소개, 그라데이션 방향, 포인트 색 |
| 디자인 규칙 | Claude Code | `DESIGN.md`, seed-design.io 참고 | 단일 포인트 색, 번짐 효과 빼기 |
| 케이스 글 | Claude Code | 프로젝트 문서를 근거로 6칸 정리 | 사실 확인과 정정, 넣을 숫자 |
| 화면 점검 | Aside | 데스크톱 전체 스크롤 점검 | 어색한 곳 판단 |

자세한 기록은 [`docs/위임로그/신종원.md`](docs/위임로그/신종원.md), 나를 정리한 내용은 [`brand.md`](brand.md)에 있습니다.

---

## 1. 확정된 방향

**정체성**
- 하나의 직무명보다 **문제를 제품으로 바꾸는 방식**으로 설명되는 사람.
- 한 줄: **"불편함을 오래 관찰하고, 생각을 제품으로 검증합니다."**
- 3원칙: ① 불편함을 오래 관찰합니다 ② 맥락을 서비스 구조로 바꿉니다 ③ 직접 만들고 다시 검증합니다.

**대표 프로젝트**
- **Roam** — 전시 방문 전·중·후의 선택과 회고를 AI 동행 경험으로 연결한 서비스(LIVE, roam.ai.kr). 현재 직접 현장 사용성을 테스트하며 본격 검증을 준비 중.
- **Artner** — 기존 도슨트의 접근성·개인화·기록성 부족을 AI 채팅, 사진 기반 진입, 오디오 도슨트, 하이라이트 저장으로 풀어낸 iOS 앱.
- **오늘 오디가?** — 개인 맛집 계정과 주변 사람들의 반복적인 장소 추천 요청에서 출발한 직접 방문 기반 큐레이션 지도와 AI 추천 서비스.
- **Nower** — Now와 -er를 합쳐 만든 일정 컴패니언. 일정까지 남은 시간, 진행 중 일정, 출근 준비, 하루 회고를 통해 현재에 집중하도록 돕는 iOS/macOS 앱.
- **아낀거지** — 자동 지출 기록이 놓치는 소비 인식을 수동 기록, 절약 금액, 저금통, 챌린지, 커뮤니티 인증으로 다시 붙잡은 앱.
- **DodamDodam** — 산후우울증과 정보 단절을 겪는 초보 임산부에게 명상, 정책, 주요 연락처, 병원 지도를 연결한 지원 서비스.
- 수상: 장애인 보조공학기기 공모전 최우수상(2021) · DTech 한국사회복지협의회장상(2023) · Startup DNA 최우수상(2026)

**홈 구성**
- 히어로 배너
- 사고하는 방식에 대한 태도
- 고민하며 프로덕트로 만들어본 경험
- 시도와 검증
- 생각의 기록
- About

**비주얼 DNA (핵심 결정)**
- 레퍼런스: `ref.jpg` / `ref2.jpg` — **얇고 섬세한 손그림 수채 보태니컬**(흰 코드프레스 종이, 주황 꽃 + 가는 초록 잎).
- 원칙: **여린 수채 모티프 × 정제된 편집 타이포**의 대비. 흰 여백 최대, 색은 수술칼처럼 절제.
- 참고 무드: growon.kr × visualidentity.studio × apple.com/iphone (정제·미니멀·미감).

---

## 2. 에셋 생성 파이프라인

`scripts/gen-assets.mjs` — Gemini 이미지 모델로 레퍼런스 스타일의 보태니컬 에셋을 배치 생성. 앱 빌드와 무관한 독립 도구로 `scripts/`에 격리되어 있고 자체 `scripts/package.json`을 갖는다.
- 레퍼런스(`scripts/ref.jpg`,`scripts/ref2.jpg`)를 **스타일 참조**로 물려서 붓결을 맞춤.
- 변수(종류·실루엣·잎·꽃·구도)를 조합해 **다양하게** 뽑음.
- 각 에셋마다 **배경본(`이름.png`) + 배경제거본(`이름_nobg.png`)** 저장.

**실행**
```bash
cd /Users/sjw/ted.urssu/jw_portpolio
cd scripts && npm i @google/genai sharp                                  # 한 번만
node --env-file="/Users/sjw/ted.urssu/Roam/.env" scripts/gen-assets.mjs
```
- 키는 Roam `.env`의 `GEMINI_API_KEY_2`를 재사용.
- 저렴하게: 앞에 `IMAGE_MODEL=gemini-2.5-flash-image`.
- 결과물은 `public/assets/`(앱이 실제로 참조하는 위치).
- 참고: `scripts/botanical-prompt-kit.md`에 프롬프트·변수 시스템 정리(다른 이미지 AI에도 사용 가능).

---

## 3. 파일 구조

포폴 사이트는 **Vite + React + TypeScript + Framer Motion** SPA다(`src/`). 원래 자기완결형 정적 `index.html` 한 파일이었던 것을 이 스택으로 마이그레이션했다.

```
jw_portpolio/
├─ README.md                  ← 이 문서
├─ index.html                 ← Vite 진입 HTML (빈 셸, 실제 마크업은 src/에서 렌더)
├─ src/
│  ├─ main.tsx, App.tsx       ← 진입점, react-router-dom 라우팅 (/, /article/:id)
│  ├─ components/             ← Nav, Hero, About, Work, Journey, Articles, Footer, Grain, Reveal
│  ├─ pages/                  ← Home, Article
│  ├─ data/                   ← work.ts, journey.ts, articles.ts (+ articles.test.ts)
│  ├─ hooks/                  ← useThemeToggle.ts
│  └─ styles/                 ← tokens.css, global.css, frames.css 등 컴포넌트별 CSS
├─ public/assets/              ← 생성된 에셋 (배경본 + *_nobg 투명본), Vite가 그대로 서빙
├─ scripts/                   ← 에셋 생성 도구 (앱 빌드와 무관, 자체 package.json)
│  ├─ gen-assets.mjs          ← 에셋 배치 생성기
│  ├─ list-models.mjs         ← 사용 가능한 이미지 모델 확인 유틸
│  ├─ botanical-prompt-kit.md ← 프롬프트/변주 시스템 레퍼런스
│  └─ ref.jpg, ref2.jpg       ← 스타일 레퍼런스(수채)
├─ docs/archive/              ← 마이그레이션 이전 자료 (index-legacy.html 등, 읽기 전용)
├─ writing/
│  ├─ roam-retrospective.md   ← Roam 제작 회고 (velog 발행용)
│  └─ roam-launch-hooks.md    ← 링크드인·스레드·긱뉴스·디스콰이엇 훅
└─ design/
   └─ design-lab.html         ← 폰트·색·질감·형태 원자 탐색판
```

**실행**
```bash
npm run dev       # Vite 개발 서버 (HMR)
npm run build     # tsc -b 타입체크 후 vite build → dist/
npm run preview   # 프로덕션 빌드 로컬 서빙
npm test          # vitest run
```

---

## 4. 진행 상태 & 다음 할 일

- [x] 정체성·프로젝트·시도와 검증 정리 (활동 내역 기반)
- [x] 비주얼 방향 확정 — 손그림 수채 보태니컬
- [x] 에셋 생성 파이프라인 구축 (레퍼런스 참조 + 배경/투명 2버전)
- [x] 선별한 에셋으로 포폴 사이트 수채 DNA로 재설계
- [x] Vite + React + TypeScript + Framer Motion으로 마이그레이션
- [ ] velog 회고 발행 + 채널별 훅 배포
- [ ] 확인 필요: 이름 표기(신종원/Shin Jongwon), Articket 상세 화면/시뮬 기반 정리, velog·LinkedIn 링크

---

## 5. 열려 있는 메모
- 배경 제거(`_nobg`)는 흰 종이 키아웃 방식 — 여린 가장자리가 갉이면 임계값 조정 또는 모델 기반 제거로 교체.
