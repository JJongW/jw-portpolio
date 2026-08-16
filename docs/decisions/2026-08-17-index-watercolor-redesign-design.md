# index.html 수채 보태니컬 리디자인 — 디자인 스펙

날짜: 2026-08-17
상태: 브레인스토밍 확정, 구현 계획(writing-plans) 대기

## 배경

`README.md`에 확정된 비주얼 DNA(얇은 손그림 수채 보태니컬, 흰 여백 최대, 절제된 색)를 실제로
`index.html`(현재 v5 — 타이포 뼈대만 있고 에셋 미반영)에 입히는 리디자인.

`gen-assets.mjs`로 생성한 에셋 중 브라우저 컴패니언(`.superpowers/brainstorm/`)에서 육안으로
17종을 보고 11종을 선택했고, 인터랙션 방향은 사용자가 직접 캡처한 레퍼런스
(`design/umano-reference/umano-design-reference.md` + `refs/*.jpg`, umanodesign.studio 실측)에서
**구조만** 차용하기로 했다. umano의 폰트(AM Le Cygne)·오렌지 브랜드컬러·사진·브랜드마크는
저작물이므로 베끼지 않는다 (레퍼런스 문서 7절에 이미 명시됨).

중간에 "표본 시트(허바리엄 라벨)" 컨셉을 한 차례 제안했으나 사용자가 오글거린다고 기각함 —
프로젝트 카드에 학명식 라벨/채집번호 같은 장치는 넣지 않는다.

이후 사용자가 두 번째 레퍼런스로 `design/kaisei-v4-reference/kaisei-sadatoki-v4-reference.md`
(kaiseisadatoki-v4.vercel.app 실측)를 추가하고, **"KAISEI의 전체적인 와이어프레임·화면 감각·질감을
참고하고 UMANO의 스크롤 스크러빙을 자연스럽게 합치는"** 방향으로 최종 정리함. 프로토타입을
브라우저 컴패니언으로 확인했고 "상당히 별로긴 하네" 정도의 애매한 승인("일단 이렇게 가자")을
받음 — 톤 디테일은 실제 구현 단계에서 더 조정할 여지가 있다는 뜻으로 기록해둔다.

## 1. 선택된 에셋 (11종)

`assets/` 아래 `*_nobg.png` 기준.

- `tree_nobg.png` — 오렌지 나무 (curated)
- `sprig_nobg.png` — 마리골드 잔가지 (curated)
- `leaf_nobg.png` — 이파리 (curated)
- `bloom_nobg.png` — 꽃 한 송이 (curated)
- `vine_nobg.png` — 길게 늘어지는 넝쿨 (curated)
- `x-wisteria-vine-lush-and-full-sparse-leaves-abundant-tiny-fl_nobg.png` — 위스테리아, 풍성
- `x-wildflower-sprig-gently-weeping-cascading-sparse-leaves-a-_nobg.png` — 야생화 잔가지, 늘어짐
- `x-orange-tree-sparse-and-airy-sparse-leaves-a-single-bloom_nobg.png` — 오렌지 나무, 성긴
- `x-lemon-tree-sparse-and-airy-densely-layered-leaves-no-flowe_nobg.png` — 레몬 나무, 잎 빽빽
- `x-lemon-tree-gently-weeping-cascading-just-a-few-leaves-abun_nobg.png` — 레몬 나무, 늘어짐
- `x-lavender-sprig-windswept-and-leaning-densely-layered-leave_nobg.png` — 라벤더, 바람에 기울어짐

나머지(유칼립투스, 펀 4종, 위스테리아 라운드형)는 이번 라운드에서 미사용.

## 2. 팔레트

`ref.jpg` 실측(마리골드 오렌지·올리브그린) 기반으로 기존 accent를 교체.

| 토큰 | 값 | 비고 |
|---|---|---|
| `--paper` | `#F6F4EF` | 기존 `#f4f3ef`보다 살짝 따뜻한 종이색 |
| `--ink` | `#171613` | 유지 |
| `--dim` | `#6c6a63` | 유지 |
| `--bloom` | `#D9531F` | 기존 accent `#E25757`(코랄) 대체 — ref.jpg 실제 마리골드 오렌지 |
| `--leaf` | `#5B7A4A` | 신규 — 지금까지 사이트에 없던 색, 에셋 줄기색에서 가져옴 |

## 3. 타이포그래피

- **Pretendard** — 계속 주역. 헤드라인·nav·프로젝트 타이틀·본문 전부.
- **IBM Plex Mono** — 날짜·수상연도 같은 짧은 라틴/숫자 캡션에만 보조로 사용.
- **Fraunces는 채택하지 않음.** 라틴 세리프라 한글 글리프가 없고, 국문 텍스트에 걸면
  브라우저가 폴백 폰트에 이탤릭을 강제로 씌워서 깨져 보인다.
  **한글 텍스트에는 절대 `font-style: italic`을 쓰지 않는다.** (사용자 명시 지시)
- About "3원칙" 워드하이라이트 문단은 별도 서체 대신 **Pretendard 굵은 웨이트 + 큰 사이즈**로
  시각적 강조를 준다.
- **Playfair Display** (또는 Bodoni Moda) — kaisei 레퍼런스의 장식적 디스플레이 세리프(The Night
  Watch, 유료 라이선스) 대체용. **오직 라틴 전용 요소**에만 쓴다: 히어로 영문 워드마크, 섹션
  대형 워터마크 단어(WORK/ABOUT 등). 한글에는 걸지 않으므로 위 이탤릭 금지 규칙과 충돌 없음.
  Non-italic, 900 weight로만 사용.

## 4. 인터랙션 시스템 (umano 구조 차용)

색·폰트·카피는 우리 것, 스크롤 메커니즘만 umano 레퍼런스 문서의 실측 패턴을 따른다.

1. **Lenis 스무스 스크롤**을 기반으로 깐다 — 나머지 스크롤 연출이 이걸 전제로 함.
2. **Nav pill 상태 전환** — umano처럼 스크롤 구간에 따라 nav 내용/폭이 바뀜
   (히어로 구간 → 본문 구간 → 프로젝트 캐러셀 구간에서 진행 도트로 치환).
3. **워드 하이라이트**는 **히어로에는 쓰지 않는다.** About 섹션의 "문제부터 의심한다 · 혼자
   끝까지 간다 · 실패를 감추지 않는다" 3원칙 문장에만 적용 — 스크롤에 따라 왼쪽 단어부터
   순서대로 밝아짐.
4. **가로 스크롤 캐러셀** — `position:sticky` + 섹션 높이로 스크롤 진행률(0→1)을 계산해
   `translateX`만 움직인다(GPU 전용, layout 속성 애니메이션 금지). Roam·Articket·오디가·Nower
   4개 프로젝트. **카드 박스·그림자·radius 없음** (kaisei 원칙 — 박스는 원형 버튼과 커서에만
   허용). 에셋 하나 + 타이틀 + 짧은 설명 + `[Year] [Stack] [Role]` 형태의 브래킷 메타 + 원형
   아웃라인 버튼(점 + 라벨, 예: "roam.ai.kr")으로 구성. 학명식 라벨/채집번호 장치는 안 씀.
5. **확대 와이프 전환** — 프로젝트 캐러셀이 끝나는 지점에서 보태니컬 에셋 하나(예: bloom 또는
   leaf)가 화면을 가득 채우도록 스케일업되며 다음 섹션(About)으로 전환.
6. **푸터 커튼 리빌** — 본문이 스크롤로 밀려 올라가며 뒤에 고정돼 있던 푸터(연락처)가 드러나는
   구조.
7. **캔버스 필름 그레인** — umano의 정적 노이즈 PNG 대신 **kaisei의 실시간 캔버스 그레인**
   (매 프레임 랜덤 알파 픽셀 재생성)을 채택. 수채 콜드프레스 종이 결이라는 컨셉과 umano안보다
   더 잘 맞음. `prefers-reduced-motion`에서 정지시킨다.
8. **커스텀 커서 — 링 + 점** — kaisei 실측(50px 링 + 6px 점, 링은 lerp로 지연 추종)을 채택.
   색은 `--bloom`. 데스크톱(포인터 있는 환경)에서만 표시, 모바일/reduced-motion에서 숨김.
9. **점선 구분선** (`1px dashed`) — 섹션 경계·카드 사이 구분에 solid hairline 대신 kaisei의
   점선을 채택. "지면(紙面)" 느낌의 핵심 디테일.
10. **대형 섹션 워터마크** — 각 섹션 상단에 그 섹션을 가리키는 영문 단어(WORK/ABOUT/CONTACT)를
    Playfair Display 900, 아주 흐리게(leaf green 계열, opacity ~.15) 배경처럼 깔아둔다.
    kaisei의 일본어 워터마크 장치를 영문으로 치환한 것 — 한글 이탤릭 문제와 무관.
11. **원형 아웃라인 버튼 언어** — "다음/이동/방문" 성격의 모든 CTA는 원형 테두리 + 중앙 점 +
    옆에 라벨 텍스트로 통일 (히어로의 "Scroll", 프로젝트의 "Launch/사이트 링크" 등).

이징은 umano 실측값(`cubic-bezier(0.16,1,0.3,1)` 기본, 큰 전환은 `cubic-bezier(0.76,0,0.24,1)`)을
그대로 가져온다 — 색상표현이 아니라 모션 문법이라 국적/브랜드 상관없이 재사용 가능.

## 5. 히어로 — kaisei "커버 페이지" 구성

문장형 카피(예: "iOS에서 시작해 제품 전체를 만드는 풀스택 개발자" 같은 서브카피 문장)를 **넣지
않는다.** kaisei 홈 화면(스크롤 없는 1화면, 이름을 장식적 워드마크로 크게 걸고 나머지는 메타
정보로만 채우는 구성)을 그대로 구조로 차용:

- **영문 워드마크** — Playfair Display 900, 초대형. `SHIN JONGWON` 등 영문 표기 자리에 넣되,
  **이름 영문 표기(신종원 vs Shin Jongwon)가 README에 "확인 필요" 항목으로 아직 미확정**이라
  구현 시 플레이스홀더로 두고 확정되는 대로 교체한다.
- **역할 태그** — 문장이 아닌 짧은 두 줄 라벨. 예: `FULL-STACK PRODUCT DEVELOPER` +
  (옅은 톤으로) `iOS로 시작해 제품 전체를 만든다` — 후자도 완결 서술문이 아니라 태그처럼 짧게.
- `vine_nobg.png` — 비대칭 배치, 살짝 흔들리는 넝쿨 에셋 하나.
- **세로 소셜 링크** — 화면 우측 가장자리에 `writing-mode: vertical-rl`로 GitHub/Velog/LinkedIn
  나열. **실제 URL 확정 필요** (README "확인 필요" 항목과 동일 — velog·LinkedIn 링크).
- **하단 메타바** — 점선 구분선 위에 `Based in Seoul` / 실시간 시계 / 원형 "Scroll" 버튼을
  좌·중·우로 배치 (kaisei의 Version/LocalTime/Menu/NextPage 바를 재해석).

## 6. 접근성 / 성능 (web-design-guidelines 체크리스트 반영)

- `prefers-reduced-motion` 존중 — 기존 index.html에 이미 `.rv` 클래스로 일부 처리돼 있음, 신규
  스크롤 인터랙션(Lenis, 캐러셀, 와이프, 커서)도 전부 이 미디어쿼리에서 꺼지게 만든다.
- 새로 들어가는 모든 `<img>`는 장식용이면 `alt=""`, 의미 있는 경우 실제 `alt` 텍스트, 그리고
  레이아웃 시프트 방지를 위해 `width`/`height` 명시.
- 애니메이션은 `transform`/`opacity`만 사용 (`transition: all` 금지).
- 포커스 인디케이터 제거 없이 유지 (`outline:none` 단독 사용 금지).

## 미해결 항목 (구현 전 확정 필요)

- **이름 영문 표기** — 히어로 워드마크에 쓸 정확한 표기(Shin Jongwon / SHINJONGWON 등). README
  "확인 필요" 항목과 동일 건.
- **소셜 링크 URL** — GitHub·velog·LinkedIn 실제 주소. 세로 소셜 링크에 필요.
- Playfair Display vs Bodoni Moda 중 최종 선택 — 둘 다 후보로만 잡아둠, 실제 구현 시 워드마크에
  대입해보고 결정.

## 스코프 아님

- 표본 시트 / 학명 라벨 / 채집번호 같은 장식적 텍스트 장치 (기각됨)
- umano의 서체(AM Le Cygne)·오렌지 브랜드컬러·사진·브랜드마크, kaisei의 The Night Watch 폰트·
  사진(수상 포스터/명함) — 둘 다 원본 자산이므로 구조·모션 문법만 차용하고 색상값·폰트·사진은
  가져오지 않는다.
- velog 회고 발행, 그 외 팩트 확인(이름 표기 제외 나머지) — README의 별개 진행 항목

## 다음 단계

`writing-plans` 스킬로 넘어가 `index.html` 구현 계획(섹션별 마크업, Lenis/캐러셀/와이프 JS 구조,
에셋 배치, 접근성 체크리스트 반영 순서)을 작성한다.
