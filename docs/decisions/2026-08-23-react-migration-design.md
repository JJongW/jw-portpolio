# React + Framer Motion 전환 + 저장소 정리 — 설계

## 배경

`index.html` 단일 정적 파일로 SEED(seed-design.io) 스타일 스크롤 인터랙션(스티키 카드, 가로 스크럽, 스크롤 velocity 기반 radius, 커튼 리빌 footer)을 바닐라 JS로 재현하는 과정에서 z-index 스태킹 함정, 손으로 짠 velocity 스프링 수식 등 반복적인 버그가 발생했다. React + Framer Motion으로 전환하면 이 효과들이 `useScroll`/`useVelocity`/`useSpring`/`useTransform` 같은 검증된 프리미티브로 대체되어 같은 종류의 버그가 구조적으로 줄어든다. 동시에 저장소가 여러 차례의 리디자인(watercolor botanical → kaisei → SEED)을 거치며 쌓인 죽은 참고자료·미사용 에셋으로 어수선해졌으므로 전환 작업과 함께 정리한다.

## 범위

- 현재 `index.html`(메인 페이지)과 `article.html`(아티클 상세, `?id=` 쿼리로 2개 글 토글)을 **기능적으로 동일한** React 앱으로 1:1 포팅. 새 기능/섹션 추가 없음 — 이번 라운드는 순수 재플랫폼.
- 저장소 정리: 실제 사용되는 에셋만 남기고 나머지는 `docs/archive/`로 이동, 에셋 생성 툴링은 `scripts/`로 이동.
- 배포 설정(Vercel)은 사용자가 별도 계정에서 직접 연결 — 이 작업은 표준 Vite 빌드 산출물(`dist/`)만 만들어두면 됨.

## 아키텍처

**Vite + React 18 + TypeScript + Framer Motion + react-router-dom.** 라우트는 두 개뿐:
- `/` — 메인 원페이지 (Nav, Hero, About, Work, Journey, Articles, Footer)
- `/article/:id` — 아티클 상세 (`roam-retrospective` / `roam-launch-note`)

빌드 산출물은 정적 파일(`dist/`)이라 지금처럼 아무 정적호스팅/Vercel에 그대로 배포 가능 — 서버 런타임 불필요.

## 디렉터리 구조

```
/
  index.html                 ← Vite 엔트리 (새로 작성, 최소 shell)
  vite.config.ts, tsconfig.json, package.json
  src/
    main.tsx                 ← ReactDOM root + BrowserRouter
    App.tsx                  ← 라우트 정의
    pages/
      Home.tsx                메인 페이지 조립
      Article.tsx              /article/:id
    components/
      Nav.tsx                  플로팅 pill, 스크롤 hide/show, 활성 링크 sync
      Hero.tsx
      About.tsx                sticky 라벨 + principle 카드 컬럼
      Work.tsx                 sticky pin + 가로 스크럽 트랙 (Framer useScroll/useTransform)
      Journey.tsx               벤토 그리드 (4n+1/2/3/0 반복 패턴 유지)
      Articles.tsx              카드 그리드
      Footer.tsx                fixed + 커튼 리빌
      Grain.tsx                 필름 그레인 canvas
      SeamRadius.tsx            hero→dark 시접 velocity-radius (useVelocity/useSpring)
    hooks/
      useThemeToggle.ts         localStorage 연동, 최초 진입 라이트 고정
    data/
      work.ts                   프로젝트 카드 데이터 (현재 4개: Roam/Articket/오디가/Nower)
      journey.ts                여정 타임라인 데이터 (현재 4개)
      articles.ts                아티클 메타 + 본문 (현재 2개 실글 + 2개 "준비 중" 자리)
    styles/
      tokens.css                현재 :root 디자인 토큰 그대로 포팅 (색/spacing/motion/radius)
      global.css
  public/
    assets/portpolio_asset/human_take_photo.png   ← 실제 사용 중인 유일한 이미지
  scripts/                     ← 에셋 생성 툴링, 빌드된 앱과 무관
    gen-assets.mjs, list-models.mjs, botanical-prompt-kit.md, ref.jpg, ref2.jpg
  docs/
    decisions/                 2026-08-22, 2026-08-23 문서는 유지(현재 SEED 방향과 관련)
    archive/
      index-legacy.html         현재(교체 전) index.html 원본 보존
      article-legacy.html       현재 article.html 원본 보존
      assets/                    bloom/leaf/olive/sprig/tree/vine(+_nobg), x-* 12개, scroll-math.mjs(+test) — 현재 라이브 사이트가 참조하지 않는 것 확인 완료
      design/kaisei-v4-reference/, design/umano-reference/
      decisions/2026-08-17-*.md, 2026-08-18-*.md
  design/design-lab.html       ← 유지 (폰트/컬러 샌드박스, 앱과 무관하지만 계속 유용)
  writing/, .claude/, .agents/, README.md   ← 그대로 유지
```

`_to_delete/`는 git에 추적된 적 없는 로컬 전용 폴더라 그냥 삭제.

## 데이터 흐름

정적 콘텐츠(work/journey/articles)는 컴포넌트에 하드코딩된 JSX가 아니라 `src/data/*.ts`의 타입 있는 배열로 분리. 각 섹션 컴포넌트는 이 배열을 `.map()`으로 렌더링. 이렇게 하면:
- journey 벤토에 타일을 추가할 때 배열에 항목만 추가하면 됨(오늘 CSS `nth-child(4n+…)` 반복 패턴으로 만든 자동 확장을 그대로 유지).
- articles에 새 글을 추가할 때 `articles.ts`에 메타+본문만 추가하면 `/article/:id`가 자동으로 라우팅.

## 인터랙션 재구현 매핑 (오늘 겪은 버그 → Framer Motion 대체)

| 기존(바닐라 JS) | 문제 | React/Framer 대체 |
|---|---|---|
| `#work` 수동 rAF + `translateX` 계산 | 없음(정상 동작), 그러나 SEED 실측 비율 맞추려면 수식 재조정 반복 필요 | `useScroll({target})` + `useTransform`으로 진행률→translateX 매핑, 값 튜닝만 하면 됨 |
| `.frame--light`/`.frame--dark`/`#about` z-index 수동 관리 | 스태킹 컨텍스트 트랩 버그 2회 발생 | Framer의 `layout`/`AnimatePresence`는 이런 수동 z-index 곡예 자체가 불필요한 구조로 다시 그림(섹션 배경 전환을 겹치는 절대배치 대신 실제 순차 배치 + radius 값만 애니메이션) |
| 손으로 짠 scroll-velocity → radius 스프링 (`r += (target-r)*0.18`) | 자동화 검증 어려움, 튜닝값 임의 | `useVelocity(scrollY)` + `useSpring`으로 표준 스프링 물리 사용 — 댐핑/강성 파라미터로 튜닝 |
| `.foot` position:fixed + `#foot-spacer` 높이 JS 계산 | 없음(정상), 코드가 장황함 | `useMotionValueEvent` 또는 그냥 CSS `position:sticky` 유지 가능(fixed+spacer 트릭은 React에서도 동일하게 유효, 굳이 안 바꿔도 됨) |

## 에러 처리 / 엣지 케이스

- `/article/:id`에 존재하지 않는 id가 오면 → `articles.ts`에서 못 찾을 시 `/`로 리다이렉트(현재 바닐라 버전의 `DEFAULT_ID` 폴백과 동등한 동작을 명시적 라우팅으로).
- `prefers-reduced-motion`: 모든 Framer 애니메이션에 `useReducedMotion()` 훅으로 즉시-완료 폴백 (현재 각 효과마다 개별 체크하던 것을 훅 하나로 통일).
- 다크모드 초기값: 현재처럼 `localStorage` 값이 있을 때만 따르고 없으면 항상 라이트로 시작(OS 설정 무시) — 로직 그대로 포팅.

## 테스트

- 빌드 검증: `npm run build` 성공 + `npm run preview`로 로컬 프로덕션 빌드 실기기 확인.
- 시각 회귀: 이번 세션에서 확정한 3개 지점(hero→dark 시접, work 가로스크럽, footer 커튼리빌)을 데스크톱(1920px)·모바일(~390px) 양쪽에서 재확인 — 오늘 했던 것과 동일한 수동 스크린샷 비교 절차.
- 자동 테스트는 추가하지 않음(현재도 없음, 포트폴리오 규모에 과함) — `scroll-math.mjs.test.mjs`는 대상 코드 자체를 archive로 옮기므로 함께 archive.

## CLAUDE.md 갱신

전환 완료 후 `CLAUDE.md`를 새 구조(Vite 커맨드, src/ 구조, 컴포넌트 위치, 데이터 파일 수정 방법)에 맞게 다시 씀 — "no framework, no build step" 문구 등 이제 틀린 내용 전부 교체.
