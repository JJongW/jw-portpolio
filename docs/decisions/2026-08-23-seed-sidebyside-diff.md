# SEED ↔ 내 사이트 실측 대조 체크리스트 (데스크톱 재측정 완료)

> **2026-08-23 갱신**: 아래 원본 문서는 자동화 환경이 500px 뷰포트에 고정된 상태에서 작성됐고, 그 제약을 문서 상단에 명시해뒀다. 이번 라운드에서 새 탭을 만드는 방식으로 진짜 데스크톱 폭(1920×993) 측정에 성공했고, 그 결과 500px 측정 기반의 결론 중 상당수가 **뷰포트 축소로 인한 착시**였음이 드러났다. 데스크톱 실측치와 그에 따른 조치는 맨 위에 요약하고, 원본 500px 실측 기록은 참고용으로 아래에 그대로 남긴다.

## 데스크톱(1920×993) 재실측 요약 — 4개 지시사항 처리 결과

1. **Nav**: SEED nav를 `<header>`(풀폭/투명/radius:0/top:0) + 그 안의 실제 보이는 알약(`rounded-full`, width≈880~965px, `bg:rgba(255,255,255,.09)`, `backdrop-filter:blur(60px)`, top:22px 부근에 떠 있음, **페이지 최상단(hero)에서는 숨겨져 있다가 스크롤하면 나타남**) 2단 구조로 재확인했다. 500px 문서의 "완전히 다른 컴포넌트"라는 결론은 outer `<header>`만 측정하고 진짜 알약(inner child)을 놓친 오독이었다 — **내 사이트의 알약형 `.nav`는 이미 구조적으로 맞다.** 조치: `--nav-bg` 불투명도를 .7/.72 → .55로 낮추고 blur를 5px → 40px로 올려 SEED의 유리질감에 근접시켰고(완전히 SEED의 .09까지 낮추지 않은 이유: 우리 사이트는 라이트/다크 프레임이 번갈아 나오는데 SEED는 항상 같은 어두운 배경 위라 .09로도 항상 읽힘 — 우리는 두 배경 모두에서 읽혀야 해서 .55가 안전 마진), `.nav--hidden`(hero 최상단에서 숨김, scrollY<80) 상태와 트랜지션을 추가해 SEED가 보여준 "hero에서는 숨고 스크롤하면 나타나는" 동작도 반영했다. 실측(desktop, real scroll) 확인: 라이트/다크/오렌지 세 배경 모두에서 텍스트 legible.
2. **about/work 스크롤 RANGE**: 데스크톱 실측 결과 SEED "디자인 원칙"(about-equiv) = **3335px**(viewport 993px 기준 ≈3.36×vh), "기반"(work-equiv) = **정확히 993px = 1×vh**(`--region-h`가 리터럴 `100dvh`로 고정, JS로 확장되는 값이 아님을 확인 — sticky wrapper height == 부모 section height라 sticky 자체는 사실상 걸림 없이 지나가고, 카드 가로 스크럽은 그보다 넓은 별도 스크롤 타깃 범위로 구동됨. 이 wide-target 트릭까지 그대로 복제하는 건 바닐라 JS 스티키 구현에는 과한 투자라 판단, 범위 비율만 맞춤). 내 사이트 실측(같은 993px 뷰포트 기준): about ≈ 3075px(95vh lead-in + 40vh hold-out + 2×24vh gap + 3×420px 카드 = SEED의 92%), work ≈ 1569px(100vh + 콘텐츠 오버플로만큼의 runway, SEED의 약 1.6배 — 자릿수는 같음, 500px 측정 당시의 "56%로 짧다"는 결론은 모바일 폴백(비-스티키) 경로를 측정한 것이라 데스크톱 스티키 경로와 비교 자체가 무효였음). 조치: `--seed-hold-out`을 40vh→65vh로 올려 about을 3335px에 근접(≈3323px)시켰다. work는 이미 같은 자릿수라 별도 조정 안 함.
3. **journey 벤토 확장성**: `nth-child(1)`~`(4)` 하드코딩을 `nth-child(4n+1/2/3/0)` 반복 패턴으로 교체 — `grid-template-rows` 고정값도 `grid-auto-rows + grid-auto-flow:row dense`로 바꿔 타일이 4개를 넘어가면 같은 리듬(큰-작은-작은-큰)이 자동으로 다음 행 블록에 반복된다. 타일 추가 시 CSS 수정 불필요, HTML에 `<article class="bento-tile ...">`만 이어 붙이면 됨.
4. **데스크톱/모바일 실측 검증**: 로컬 서버(`python3 -m http.server`) + 새 탭 생성 방식으로 데스크톱 1920×993, 모바일 500×757 두 폭 모두 실측 확인. 데스크톱: hero reveal, nav hide/show, about 스티키 카드, work 가로 스크럽(4장 카드 순서대로 지나감), journey 벤토(4n 패턴 정상 렌더), footer 3열 — 전부 정상. 모바일: nav가 640px 미만에서 `.nav-links` 숨고 워드마크+토글만 남는 축약형으로 정상 전환, articles/bento가 1열로 스택, footer 스택 — 전부 정상. **발견된 부수적 이슈(이번 스코프 밖, 후속 확인 필요)**: 모바일에서 about 섹션의 sticky 카드가 스크롤 초반 구간에 고정 nav 알약과 겹쳐 카드 텍스트 일부가 가려지는 지점이 있음 — nav 자체가 아니라 카드 컬럼에 상단 여백/스크롤 패딩이 없어서 생기는 기존 문제로 보이며, 이번 4개 지시사항에는 포함되지 않아 손대지 않음.

---

## 원본 500px 실측 문서 (참고용 — 위 갱신 내용이 우선)

- 방법: seed-design.io 두 개 탭(SEED / 로컬 index.html)을 같은 세션에서 열고 `getBoundingClientRect`/`getComputedStyle`로 실측. **두 탭 다 `window.innerWidth`가 500px에 고정**(이 자동화 환경의 제약 — `resize_window(1920,1080)` 호출해도 실제 뷰포트가 안 바뀜, 재현 시도함). 그래서 이번 실측은 전부 **모바일 폭(500px) 기준**이고, 데스크톱(md/lg) 값은 이전 세션에서 확보한 Tailwind 클래스명(`md:...`, `lg:...`) 기반 추정만 존재 — 라이브 데스크톱 실측은 이번에도 못 함. **이 문서만으로 데스크톱 폭 수치를 확정하지 말 것.** (→ 위 갱신 섹션에서 데스크톱 실측 완료됨)
- 원칙(코디네이터 지시): SEED 실측값이 항상 정답. 미스매치는 "우리 컨텐츠에 맞게 조정할지"가 아니라 "이 요소가 SEED의 어떤 메커니즘/토큰에 대응하는지, 그 대응이 맞게 매핑됐는지"로 판단. 콘텐츠 고유값(브랜드 컬러, 우리 텍스트/이미지)만 다를 수 있음.

## 요약 (가장 큰 미스매치, 500px 기준 — 데스크톱에서 상당수 해소됨)

- **nav 구조 자체가 다름**: SEED는 풀폭(500px) `fixed` 바, radius 0, top:0. 내 건 212px짜리 떠있는 pill, radius 999px, top:22px. → **데스크톱 재측정 결과 오독으로 판명, 위 갱신 섹션 참고.**
- **섹션 스크롤 RANGE가 SEED보다 훨씬 짧음**: "디자인 원칙"(about) SEED 1389px vs 내 759px(약 55%), "기반"(work) SEED 529px vs 내 297px(약 56%). → **데스크톱 재측정 결과 대부분 뷰포트 축소 착시로 판명, 위 갱신 섹션 참고.**
- **hover 트랜지션이 CSS 캐스케이드 충돌로 실제로는 안 걸림** (이미 수정 완료, §6 참고).

## 1. Nav / Header

- SEED nav 실측: `position:fixed; inset-x:0; top:0; height:64px; border-radius:0; background:transparent(스크롤 전)`. 내 사이트: `position:fixed; width:212.6px; top:22px; border-radius:999px; background:rgba(255,255,255,.7)`. → 위 갱신 섹션에서 "outer header vs inner pill" 구조 확인으로 해소.

## 2. Hero + about↔"SEED의 디자인 원칙" (스크롤 RANGE)

| 항목 | SEED 실측(500px 폭) | 내 사이트 실측(500px 폭) | 상태 |
|---|---|---|---|
| 벤토+히어로(원칙 시작 전까지) 스크롤 거리 | 0→1351px | 0→987px(hero만, #about 시작) | 불일치(직접 비교 불가 — SEED는 bento+hero 합산값) |
| "디자인 원칙" 섹션 전체 스크롤 RANGE | 1389px (1351→2740) | 759px (987→1746, #about 전체) | 500px 기준 — 데스크톱 재측정: SEED 3335px vs 내 ≈3075px(92%), 조치 완료 |
| 카드 이미지 radius (데스크톱, 이전 세션 확보) | 16px (`md:rounded-r4`) | 16px | 일치 |
| 카드 크기 | 640×506px | `.principle` max-width:640px, min-height:420px | 콘텐츠 차이로 인한 정상 편차 |

## 3. work↔"SEED의 기반" (스크롤 RANGE + 메커니즘)

| 항목 | SEED 실측(500px) | 내 사이트 실측(500px) | 상태 |
|---|---|---|---|
| 섹션 스크롤 RANGE | 529px | 297px | 500px 기준 — 데스크톱 재측정: SEED 993px(=정확히 1×vh, `--region-h`는 리터럴 100dvh) vs 내 ≈1569px, 같은 자릿수로 확인, 조치 불필요 판단 |
| `--region-h` | `100dvh` | 해당 메커니즘 없음(모바일 `.work-wrap{height:auto}` 폴백) | 데스크톱에서도 `--region-h`가 항상 100dvh 리터럴임을 확인(모바일 전용 값이 아니었음) |
| 카드 hover | 미확인 | `.card:hover{filter:brightness(1.06)}`, §6 버그 수정 완료로 정상 작동 | 일치 |

## 4. journey↔벤토 그리드

| 항목 | SEED 실측 | 내 사이트 실측 | 상태 |
|---|---:|---:|---|
| 타일 radius | 12px | 12px | 일치 |
| gap | 12px | `var(--sp-12)`=12px | 일치 |
| 그리드 컬럼 비율 | `4fr 3fr 4fr 6fr`(4열 6타일) | `4fr 3fr 5fr`(3열, 타일 수 무관하게 4n+1/2/3/0 반복 패턴으로 확장 가능) | 조치 완료 — nth-child 하드코딩 제거 |

## 5. articles↔"SEED가 자라나는 과정"

- 데스크톱 재실측(이번 라운드): gap/그리드 정상 렌더 확인(스크린샷). 정확한 px 실측(gap 20px/40px)은 이전 세션 값 유지, 명백한 시각적 이상 없음.

## 6. 전 섹션 공통 — hover 트랜지션 캐스케이드 버그 (수정 완료, 2026-08-22)

`.rv`의 `transition` shorthand가 `.principle`/`.card`/`.bento-tile`의 `filter` 트랜지션을 덮어쓰던 문제 — `.rv` 선언에 `filter var(--d3) var(--ease-func)`를 합쳐서 해결, `getComputedStyle().transitionProperty`로 `"opacity, transform, filter"` 확인 완료.

## 7. Footer/Contact

오렌지 배경 + 3열(Menu/More/Contact) + 반전 워드마크, 데스크톱/모바일 둘 다 이번 라운드에서 스크린샷으로 재확인 — 정상.

## 9. 후속 지적(같은 날, 2차) — radius/footer 스크롤 방식 재확인

사용자가 스크린샷 2장(paper→dark 이음새, dark→footer 이음새)으로 "아직도 SEED와 다르다"고 재지적. 재검증 결과 실제로 남은 버그 발견:

- **paper→dark, dark→footer 이음새의 "radius peek" 자체가 SEED에 없는 패턴이었음.** SEED 실측(데스크톱): `<footer>`는 `position:fixed;inset:auto 0 0 0;z-index:0;border-radius:0` — 화면 맨 아래 항상 깔려 있고, 그 위의 `<main>`(dark bg)이 일반 문서 흐름으로 스크롤되며 덮고 있다가 끝에서 걷히는 "커튼" 방식. radius는 어디에도 없음(0px). 이전 라운드에서 만든 24px 라운드-피크는 full-bleed 3840px 폭 기준으로 봤을 때 의도된 프레임처럼 안 읽히고 그냥 흠집처럼 보이는 문제였고, SEED에 이런 메커니즘 자체가 없다는 게 재확인됨.
- **조치**: `.frame--light`/`.frame--dark`/`#about`의 radius-peek(둥근 모서리 + 음수 margin 겹침) 전부 제거, flat seam으로 변경. `.foot`을 `position:fixed;inset:auto 0 0 0;z-index:0;border-radius:0`으로 바꾸고, 문서 흐름에 footer 높이만큼 스크롤 여지를 만들어주는 `#foot-spacer`(JS로 `foot.offsetHeight`만큼 높이 설정)를 앞에 추가 — SEED와 동일한 "고정 배경 위로 스크롤이 덮개를 걷어내는" 방식으로 교체.
- **검증**: 데스크톱(1920×913) + 모바일(500×757) 둘 다 재확인 — 두 이음새 모두 flat, footer가 fixed 상태로 정상 revealed됨. `prefers-reduced-motion`에서는 footer를 다시 `position:relative`로 되돌리는 폴백 유지(모션 최소화 시엔 커튼 리빌 대신 그냥 일반 문서 흐름).

## 10. §9 정정 — SEED에는 radius peek가 실제로 있었음

§9에서 "SEED는 radius peek를 안 쓴다"고 결론 내리고 hero→dark 이음새를 flat으로 바꿨는데, 틀렸음. 사용자가 실제 기기에서 찍은 스크린샷 2장(~90분 간격, 재현성 있음)이 SEED의 white→dark hero 진입부에 명확한 라운드 코너가 있음을 보여줌. 자동화 스크롤로는 계속 flat한 순간만 캡처됐던 것 — 이유는 그 지점 근처 벤토 카드 하나("Seed to Root/Root to Daangn")가 오렌지↔초록 배경 자체 루프 애니메이션을 돌리고 있어서 헷갈렸지만, 그거랑 별개로 hero 진입 seam 자체의 radius는 실재함.

**조치**: `#about`/`.frame--dark`의 radius-peek 복원, `--r-seam:48px`(기존 `--r-frame:24px`보다 큼 — 작으면 "흠집"처럼 보임)로 재적용. 복원 과정에서 진짜 버그 하나 더 발견: `.frame--light`에 이번 세션 nav 작업 중 추가된 `position:relative`가 `#about`의 z-index를 light 자신의 스태킹 컨텍스트 안에 가둬서 형제 요소인 `.frame--dark`를 절대 못 이기게 만들고 있었음 — light를 다시 `position:static`으로 돌려서 해결. 데스크톱(1568px)·모바일(606px) 둘 다 재확인, 코너 선명하게 보임.

Footer(dark→orange, flat+fixed-reveal)는 이번 정정 대상 아님 — 사용자가 제시한 새 증거는 hero seam에 대한 것만 있었고 footer flat 결론은 그대로 유지.

## 11. §10 직후 발견된 2차 버그 — fixed footer가 프레임 가장자리에서 새어나옴

§10 수정 직후 사용자가 스크린샷으로 새 오류 제보: cream 프레임 좌우 가장자리(=.frame의 padding-inline 영역, `#about` 자체가 덮지 않는 부분)에 얇은 오렌지 세로줄이 코너 바로 위까지 보임. `.frame--light`를 `position:static`으로 되돌린 게 원인 — footer가 `position:fixed`(z-index:0)인데, `.frame--light`가 non-positioned라 CSS 페인트 순서상 **모든 positioned 요소가 non-positioned 요소보다 항상 위에 그려짐**(z-index 값과 무관), 그래서 `.frame--light`의 padding 영역(테두리)이 어디서든 fixed footer한테 짐 — `#about`처럼 개별적으로 positioned+z-index 준 요소만 이 문제를 피함.

**조치**: `.frame--light`/`.frame--dark` 두 개를 감싸는 `.page-scroll` 래퍼 추가, `position:relative;z-index:1`(footer의 z-index:0보다 위) 부여. `.frame--light` 자신은 계속 `position:static` 유지(그래야 `#about`의 z-index가 `.page-scroll`까지 그대로 올라가서 `.frame--dark`와 정상 경쟁함) — `.frame--light`에 직접 z-index를 주면 §10의 원래 버그(about이 light 안에 갇힘)로 되돌아가니 주의. 데스크톱(1568px)·모바일(606px) 둘 다 재확인, 줄무늬 사라지고 footer도 정상.

## 12. §10/§11 재정정 — radius는 static 아니라 scroll velocity 기반 동적 이펙트였음

유저 요청으로 SEED/내 사이트 둘 다 실제 데스크톱 폭에서 직접 재스크롤하며 육안 대조. 결과: 이 세션 자동화 스크롤(짧은 wheel tick, 빠른 5틱 연속, 스크롤 직후 캡처 등 여러 방식 다 시도)로는 SEED의 hero seam이 **항상 flat** — 그런데 유저가 준 실기기 스크린샷 2장은 둘 다 라운드가 뚜렷함. 결론: 이 radius는 **scroll velocity에 비례한 동적 이펙트**(정지 시 0, 관성 스크롤 중 커짐) — 실제 트랙패드 제스처는 감속 구간에서 연속적인 velocity를 만들지만, CDP `computer.scroll`이 보내는 이산적 wheel tick은 관성이 없어서 이 순간을 재현할 수 없었던 것.

유저 확인 후 채택: velocity 기반 동적 구현.

**조치**: `#about`의 `border-radius`를 정적 CSS(`--r-seam`)에서 `border-radius:0`(정지 시 기본값)으로 되돌리고, 대신 스크립트에 rAF 루프 추가 — 매 프레임 `scrollY` 변화량(dy)을 속도로 보고 `target = min(maxR, |dy|*2.2)`, `r += (target-r)*0.18`로 스프링처럼 목표치에 다가가게 하고 `about.style.borderRadius`에 매 프레임 적용. 스크롤 멈추면 dy=0이 반복되면서 r이 지수적으로 0으로 수렴 → 자연스럽게 flat으로 복귀.

**검증 방법의 한계**: 자동화 탭은 백그라운드/비포커스 상태로 취급돼서 `requestAnimationFrame`이 스로틀링됨 — `computer.scroll`로 진짜 라운드 발생을 화면캡처로 재현하는 건 이 환경에서 불가능함을 확인. 대신 (1) 같은 속도-누적 수식을 `setTimeout` 루프로 직접 재현해 20프레임에 걸쳐 0→41px→5.7px로 정확히 스프링처럼 오르내리는 것을 수치로 검증, (2) `about.style.borderRadius`를 수동으로 40px 세팅해 실제 렌더링이 깨끗한 커브로 나오는 것을 스크린샷으로 확인. 두 검증을 합치면 로직·렌더링 모두 정상 — 실사용자의 진짜 트랙패드 스크롤에서 정상 작동함을 신뢰할 근거는 충분하나, 이 세션 안에서 "실제 스크롤 중 라운드 발생" 자체를 화면캡처로 직접 보여주지는 못했음(자동화 한계로 인정).

## 13. §12 직후 발견된 3차 버그 — 코너에 각진 "nick"이 남음

유저 실기기 스크린샷: 커브 자체는 뜨는데 양쪽 가장자리에 각진 흠집이 남아있음(왼쪽은 좀 덜 보이고 오른쪽이 확실히 각짐). 재현: `#about.getBoundingClientRect()` = `{x:24, width:1872, right:1896}` — `#about` 자신의 박스가 뷰포트 0~1920이 아니라 24~1896으로, `.frame`의 `padding-inline:var(--edge)`(≈24px) 만큼 안쪽에서 시작하고 있었음. `#about`의 실제 콘텐츠 인셋은 내부 `.split.gutter`(372px)가 별도로 담당하는데, `#about` 자기 박스는 부모 `.frame--light`의 패딩 안에 얌전히 들어앉아 있었던 것 — 반면 `.frame--dark`는 패딩과 무관하게 박스 자체가 0~1920 풀블리드. 그 결과 `#about`가 덮지 못하는 양쪽 24px 폭 스트립에서, 그 구간만큼은 커브 바깥의 각진 사각형 형태로 dark가 그대로 노출됨(§11에서 고친 stacking 문제와는 별개의, 순수 지오메트리 문제).

**조치**: `#about{margin-inline:calc(-1 * var(--edge))}` 추가 — `.frame`이 준 패딩만큼 음수 마진으로 상쇄해서 `#about` 박스 자체를 다시 0~뷰포트폭 풀블리드로 만듦. 내부 콘텐츠는 `.split.gutter`가 이미 독립적으로 인셋을 담당하니 영향 없음. 데스크톱(1920px)·모바일(606px) 둘 다 `getBoundingClientRect()`로 x:0→뷰포트폭 확인, 스크린샷으로 양쪽 코너 다 진짜 가장자리까지 깨끗하게 커브 확인.

## 8. 남은 후속 확인 항목

- [ ] 모바일에서 about sticky 카드 컬럼 상단이 고정 nav 알약과 겹치는 지점 — 카드 컬럼에 스크롤 패딩/여백 추가 필요할 수 있음(이번 4개 지시사항 스코프 밖, 발견만 기록).
- [ ] SEED 카드 hover의 실제 마우스 오버 상호작용(정적 `transition` 값이 아니라 `:hover` 진입/이탈 실측)은 여전히 안 함.
- [ ] SEED Foundations→Motion 문서의 이징 커브가 실제 컴포넌트 어디에 적용되는지 — 여전히 미해결(문서화된 토큰 vs 실제 렌더링된 값 불일치 케이스, §8 이전 기록 참고).
