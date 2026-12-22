// 프로젝트 케이스 상세 페이지(/case/:id) 데이터.
// 모든 케이스는 같은 6칸 순서로 쓴다: 문제 → 역할·판단 → 과정 → 결과 → 배운 점 → 링크.
// 원칙: 문서에 근거가 있는 사실만 쓴다. 근거가 없으면 지어내지 말고 limit/결과 note에 "아직 확인하지 못함"으로 남긴다.
// 출처 메모는 각 케이스 위 주석에 둔다 (사실 확인용, 화면에는 나오지 않음).

export type CaseLink = { label: string; href?: string; note?: string };

export type CaseStudy = {
  id: string;
  title: string;
  tagline: string;
  context: string; // 언제, 어떤 자리에서 (예: 부트캠프 1차)
  period: string;
  team: string;
  role: string;
  tags: string[];
  problem: string[];
  problemLimit?: string;
  decisions: { title: string; body: string }[];
  cuts?: { what: string; why: string }[];
  process: { ai: string[]; human: string[]; note?: string };
  results: { value: string; label: string }[];
  resultNote?: string;
  learned: string[];
  links: CaseLink[];
};

export const cases: CaseStudy[] = [
  // 출처: anything-make/hatch — README.md, docs/ai-usage/README.md §2·§7, docs/ai-usage/prompts.md,
  // docs/ai-usage/mistakes.md #1·#29, docs/decisions/2026-10-28_*, 2026-10-29_PO-판단-도구로.md,
  // 2026-11-04_설문은-데모를-본-사람에게.md, docs/user-test/pilot-chat-vs-hatch.md
  {
    id: "hatch",
    title: "Hatch",
    tagline: "흩어진 기획 근거를 한곳에 모으는 PO 판단 도구",
    context: "부트캠프 1차 프로젝트",
    period: "2026.10.28 – 11.04",
    team: "혼자",
    role: "기획(PO). 구현은 Claude Code에 맡기고, 무엇을 왜 만들지는 직접 정했습니다.",
    tags: ["PO 도구", "AI 협업", "Next.js"],
    problem: [
      "PO의 아이디어는 메모장에 쌓이기만 하고, 근거와 결정 이유는 채팅창과 머릿속에 흩어집니다.",
      "문서 하나를 고쳐도 다른 문서가 어긋나는 걸 아무도 모릅니다.",
      "AI 채팅으로 기획서를 쓰면 맥락을 대화마다 다시 붙여 넣어야 하고, 왜 그렇게 정했는지와 아직 모르는 것이 남지 않습니다.",
    ],
    problemLimit:
      "이 불편을 다른 PO에게 확인한 근거는 아직 없습니다. 제가 겪은 불편에서 출발했습니다.",
    decisions: [
      {
        title: "과제 순서보다 서비스부터",
        body: "AI가 과제 단계를 그대로 따라 만들기 시작했을 때 멈췄습니다. PO 입장에서 무엇을 만들지부터 다시 정했습니다.",
      },
      {
        title: "문서 생성기에서 PO 판단 도구로",
        body: "외부 피드백 8개를 받고 방향을 바꿨습니다. 새 기능을 늘리기보다 맥락 재사용, 결정 기록, 변경 영향 연결을 먼저 하기로 했습니다.",
      },
      {
        title: "판단은 AI, 계산은 코드",
        body: "평균이나 우선순위 점수 같은 숫자는 코드가 계산하게 했습니다. AI가 모르는 것은 지어내지 않고 [확인 필요]로 남기게 했습니다.",
      },
    ],
    cuts: [
      {
        what: "데모에서 누구나 문서 생성하기",
        why: "방문자 누구나 제 비용으로 AI를 돌리게 됩니다. 데모는 읽기 전용으로 두고, 생성 장면은 영상으로 보여 주기로 했습니다.",
      },
      {
        what: "API 키 방식",
        why: "키 발급과 요금 관리가 쓰기 전부터 문턱이 됩니다. 내 컴퓨터에 설치된 Claude를 그대로 쓰게 했습니다.",
      },
      {
        what: "설문 24문항",
        why: "참가자는 데모만 보는데, 직접 만들어 본 사람에게 할 질문이었습니다. 6문항으로 줄였습니다.",
      },
    ],
    process: {
      ai: [
        "설계 문서와 작업 계획 초안",
        "코드와 테스트 작성",
        "리뷰 에이전트로 변경 내용 점검",
      ],
      human: [
        "무엇을, 왜 만들지",
        "설계 선택지 중 고르기",
        "머지(= 완성된 변경을 본 코드에 합치기) 승인",
      ],
      note: "작업 규칙을 CLAUDE.md(= AI가 매번 읽는 작업 규칙 문서)에 넣은 뒤로는 짧은 지시만으로 충분해졌습니다. 첫날 하루 동안 변경 9건을 합쳤습니다.",
    },
    results: [
      { value: "217 → 0", label: "근거 없이 단정한 수치" },
      { value: "0 → 58", label: "[확인 필요]로 남긴 곳" },
      { value: "$0.78 → $0.43", label: "문서 세 개 만드는 비용" },
    ],
    resultNote:
      "같은 자료로 AI 채팅과 Hatch에 기획 문서 세 개를 만들게 해 비교했습니다. 같은 모델로 한 번 돌린 측정이라 사용자에게 가치가 있다는 증거는 아닙니다. 실제 사용자 테스트는 아직 하지 못했고, 4차에서 확인할 예정입니다.",
    learned: [
      "기록만으로는 지켜지지 않습니다. AI의 실수와 교훈을 문서에 적어 두고도 같은 실수가 반복됐습니다.",
      "그래서 규칙을 AI가 매번 읽는 문서와 자동 검사로 옮겼습니다. 이 방식은 2차 프로젝트 LAST ONE의 PR 검사 3종으로 이어졌습니다.",
      "이후 Hatch에 팀 모드를 붙였고, LAST ONE 팀은 기획 문서 원본을 Hatch에 두고 썼습니다.",
    ],
    links: [
      { label: "데모", href: "https://hatch-steel-alpha.vercel.app" },
      { label: "GitHub", note: "비공개 레포" },
    ],
  },

  // 출처: anything-make/ikujo — README.md(역할 표, AI 사용 지도), PRD.md, docs/prd.md §3·§26,
  // docs/위임로그/신종원.md(초안, 본인 확인 필요), docs/위임로그/팀.md,
  // docs/work/jjongw/2026-11-28-scenario-v2.md, 2026-11-30-scenario-text.md
  {
    id: "lastone",
    title: "LAST ONE",
    tagline: "친구 4~6명이 한자리에서 각자 폰으로 하는 즉흥 추리극",
    context: "부트캠프 2차 프로젝트",
    period: "2026.11.25 – 11.30",
    team: "5명 팀 (PO 1, 개발 2, 디자인 1, 영상 1)",
    role: "PO. 기획 문서, 추리 시나리오, 소리, 협업 규칙을 맡았습니다. 머지된 PR 28개.",
    tags: ["팀 프로젝트", "게임", "Next.js", "Supabase"],
    problem: [
      "친구들과 모였는데 다 같이 할 거리가 마땅치 않습니다.",
      "머더 미스터리를 해 보고 싶어도 키트는 비싸고 한 번 하면 끝입니다.",
      "진행자를 맡은 사람은 비밀을 나눠 주는 준비가 번거롭고, 정작 게임을 즐기지 못합니다.",
    ],
    problemLimit:
      "'할 거리가 없다'를 실제로 얼마나 자주 겪는지는 확인하지 못했습니다. 기획 문서에도 검증 전 가정으로 적어 두었습니다.",
    decisions: [
      {
        title: "온라인이 아니라 한자리에 모여서",
        body: "조원 의견을 모아 같은 공간에서 하는 게임으로 정했습니다. 폰은 비밀 카드와 진행자 역할만 하고, 대화는 얼굴을 보고 합니다.",
      },
      {
        title: "AI는 고르기만, 지어내지 않게",
        body: "AI 진행자는 판마다 범인과 단서를 새로 정하지만, 시나리오에 미리 정해 둔 목록 안에서만 고릅니다. 서버의 규칙 검사를 통과한 결과만 씁니다. AI가 앞뒤가 안 맞는 사실을 지어내지 못하게 하려는 것입니다.",
      },
      {
        title: "정답률이 아니라 난이도를 기준으로",
        body: "정답을 모르는 AI에게 사건을 12번 풀게 했습니다. 12번 모두 맞혔지만 난이도가 너무 낮았습니다. 단서를 외우거나 한 장만 보고 풀 수 없게 규칙을 고쳤습니다.",
      },
    ],
    cuts: [
      {
        what: "음성 낭독(TTS)",
        why: "오프닝 영상에 이미 자막이 들어가서 겹칩니다.",
      },
      {
        what: "로그인, 온라인 원격 플레이, 음성 인식, AI 시나리오 생성",
        why: "한자리에 모여 한 판을 끝까지 하는 경험에 집중하려고 첫 버전에서 뺐습니다.",
      },
    ],
    process: {
      ai: [
        "범인별 진실표 4장과 시나리오 설계 초안",
        "정답을 모르는 상태로 사건 풀어 보기 (12판씩 4차례)",
        "단서 글 다시 쓰기, 소리 후보 찾기",
      ],
      human: [
        "범인별 진실표, 단서 배분, 난이도",
        "글의 문체 기준과 견본 승인",
        "소리는 후보를 직접 들어 보고 최종 선택",
      ],
      note: "팀 규칙도 만들었습니다. 머지와 리뷰는 사람만 하고, AI는 비밀 키 파일을 읽거나 본 코드에 바로 올릴 수 없게 막았습니다. 모든 PR은 이슈 연결, 작업 기록, 비밀값 노출 세 가지를 자동으로 검사받습니다.",
    },
    results: [
      { value: "1~2 → 3.0", label: "AI 블라인드 풀이 난이도 (12판 정답 유지)" },
      { value: "6개", label: "메운 스토리 구멍" },
      { value: "47개", label: "다시 쓴 단서" },
    ],
    resultNote:
      "플레이테스트를 3번 하고 의견 23개를 모았습니다. 완주율 같은 실제 사용자 지표는 아직 측정하지 못했습니다.",
    learned: [
      "정답률만 보면 안 됩니다. 12판을 다 맞혀도 난이도가 1~2면 너무 쉬운 게임입니다.",
      "범인별로 이야기를 끝까지 따라가 봐야 구멍이 보입니다.",
      "규칙을 문서와 자동 검사로 두니, 사람마다 다르게 시키지 않아도 되고 리뷰는 내용에만 집중할 수 있었습니다.",
    ],
    links: [
      { label: "서비스", href: "https://ikujo.vercel.app" },
      { label: "GitHub", href: "https://github.com/IKUZO-org/ikujo" },
    ],
  },

  // ── 개인 프로젝트 6개: 초안. 사용자 사실 확인 전 ──

  // 출처: Obsidian 취업/02_활동_프로젝트/…/20_HCI칼리지_Roam/(00_경험정리, 00_수치_사용기준, 02_문제정의,
  // 03_해결_의사결정, 04_결과_회고, 08_크래프톤_HQ_AI활용경험_최종), jw_portpolio/writing/roam-retrospective.md,
  // Roam/docs/qa/2026-07-27_service-audit.md, Roam-ios/docs/STATUS.md
  {
    id: "roam",
    title: "Roam",
    tagline: "박람회 관람 전, 중, 후를 잇는 관람 동행 서비스",
    context: "HCI 칼리지 프로젝트, 이후 이어서 개발",
    period: "2026.04 – 진행 중",
    team: "2인 팀",
    role: "기획 방향, 화면 흐름, 웹과 iOS와 관리자 화면 개발. 팀원은 인터뷰와 현장 조사를 맡았습니다.",
    tags: ["전시", "웹", "iOS"],
    problem: [
      "박람회의 부스와 이벤트 정보가 팸플릿, 인스타그램 공지, 현장 지도에 흩어져 있습니다.",
      "대기 정보를 아는 일부만 줄을 서고, 관람객은 지도와 펜과 휴대폰을 함께 들고 다닙니다.",
      "다 보고 나와도 '잘 봤다'는 감각이 남지 않습니다.",
    ],
    decisions: [
      {
        title: "동선 추천을 중심에서 내림",
        body: "처음에는 AI가 최적 동선을 짜 주는 앱이었습니다. 관람객 10명에게 물어보니 8명은 동선을 거의 보지 않았고, 10명 모두 방문 체크와 메모가 유용하다고 답했습니다. 관심 부스 저장, 방문 표시, 메모를 중심으로 바꿨습니다.",
      },
      {
        title: "로그인은 벽이 아니라 기억의 스위치로",
        body: "로그인 없이 쓰는 방식에서 로그인 필수로 바꿨다가, 둘러보기는 로그인 없이도 되게 절충했습니다.",
      },
      {
        title: "안내 캐릭터의 말투 규칙",
        body: "추천이 틀렸을 때 부스를 깎아내리지 않고, 금지어 목록을 둬서 말투를 지키게 했습니다.",
      },
    ],
    cuts: [
      {
        what: "뱃지와 점수 같은 게임 요소",
        why: "관람을 즐기는 경험을 채워야 하는 과제로 바꿔 버린다고 봤습니다.",
      },
      {
        what: "실시간 대기와 혼잡 안내",
        why: "실내 위치를 정확히 잡기 어렵고, 공식 정보가 아니며, 실제 사용 데이터가 먼저 있어야 했습니다.",
      },
    ],
    process: {
      ai: [
        "부스와 이벤트 정보를 나눠 모으고, 중복과 빠진 곳 확인",
        "기획, 개발, 점검 작업 보조",
        "브랜드 연락 메일 초안",
      ],
      human: [
        "제품 방향과 화면 흐름",
        "앱 스토어 출시 결정",
        "연락 메일 발송 승인",
      ],
    },
    results: [
      { value: "8 / 10", label: "동선을 거의 보지 않은 관람객" },
      { value: "하루 → 30분", label: "부스와 이벤트 자료 정리 시간" },
      { value: "2건", label: "실제 데이터 점검으로 찾은 저장 유실 버그 (당일 수정)" },
    ],
    resultNote:
      "만족도나 재방문 같은 사용 지표는 아직 검증 중입니다. 지금은 직접 전시장에 들고 다니며 쓰고 있습니다.",
    learned: [
      "검사가 모두 통과해도 안심하면 안 됩니다. 저장이 성공한 척 사라지는 조용한 실패가 더 위험했습니다.",
      "사용자를 대신 판단하지 말고, 판단할 재료를 놓아 주는 게 맞았습니다.",
      "아쉬운 점: 동선 가설을 검증하기 전에 기능부터 넓혔습니다.",
    ],
    links: [
      { label: "서비스", href: "https://roam.ai.kr" },
      { label: "GitHub", href: "https://github.com/JJongW/Roam" },
    ],
  },

  // 출처: Obsidian 취업/02_활동_프로젝트/…/18_Artner/00_경험정리.md, 2025_사업계획서.pdf, Artner-iOS git log
  {
    id: "artner",
    title: "Artner",
    tagline: "작품 앞에서 묻고, 듣고, 저장하는 AI 도슨트 앱",
    context: "iOS 앱",
    period: "2025.04 – 2026.04",
    team: "팀 구성 확인 중",
    role: "iOS 개발. 홈 피드, AI 채팅, 카메라 진입, 오디오 플레이어, 저장, 전시 기록, 도슨트 설정, 로그인을 만들었습니다.",
    tags: ["iOS", "AI 도슨트"],
    problem: [
      "기존 도슨트는 전시 상세 페이지 아래쪽처럼 깊은 곳에 있어 찾아 들어가기 어렵습니다.",
      "들은 해설을 평가하거나 저장하거나 기록할 수 없습니다.",
      "작품 앞에서 생긴 궁금증을 그 자리에서 풀 방법이 부족합니다.",
    ],
    decisions: [
      {
        title: "화면을 하나의 감상 흐름으로",
        body: "찾기, 묻기, 듣기, 저장하기, 기록하기를 따로 떨어진 기능이 아니라 한 번의 감상 여정으로 이었습니다.",
      },
      {
        title: "감상의 주도권은 사용자에게",
        body: "해설의 스타일, 길이, 속도, 난이도를 사용자가 직접 고르게 했습니다.",
      },
    ],
    process: { ai: [], human: [] },
    results: [],
    resultNote: "정식 출시는 하지 않아 이용자 수 같은 결과는 없습니다.",
    learned: [
      "AI 서비스에서는 생성 기능보다, 질문하고 듣고 저장하고 기록하는 경험의 흐름이 더 중요했습니다.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/JJongW/Artner-iOS" }],
  },

  // 출처: Obsidian 취업/02_활동_프로젝트/…/16_JWMAP_오늘오디가/00_경험정리.md,
  // Obsidian UX파일/JWMAP UX Logs/2026-05-27·28·29, 2026-06-11.md, GitHub JJongW/JWMAP
  {
    id: "odiga",
    title: "오늘 오디가?",
    tagline: "직접 가 본 곳으로 만든 큐레이션 지도와 추천",
    context: "개인 프로젝트",
    period: "2024.12 – 진행 중",
    team: "혼자",
    role: "기획, 웹, 관리자 화면, DB, 터미널 도구(CLI)까지 직접 만들었습니다.",
    tags: ["지도", "웹", "Supabase"],
    problem: [
      "개인 맛집 계정을 운영하며 지인들에게 '주말에 어디 가?', '카공할 데 어디?' 같은 질문을 반복해서 받았습니다.",
      "광고이거나 확인되지 않은 정보가 많아, 사람들이 여러 서비스를 오가며 비교해야 했습니다.",
    ],
    decisions: [
      {
        title: "정해 주는 앱에서 둘러보는 지도로",
        body: "첫 화면이 설문처럼 보였고, 지도에 닿기까지 두 단계를 거쳐야 했습니다. 지도에서 바로 둘러보고, 추천은 돕는 역할로 바꿨습니다.",
      },
      {
        title: "첫 화면은 적게",
        body: "전체 962곳을 한꺼번에 보여 주던 첫 화면을 '요즘 먼저 볼 만한 곳' 36곳으로 줄였습니다.",
      },
      {
        title: "제보를 받고 '내 장소 비우기' 추가",
        body: "의도하지 않은 '저장됨' 표시가 보인다는 제보를 받고 직접 비울 수 있게 했습니다.",
      },
    ],
    cuts: [
      {
        what: "확인 단계 화면과 '그냥 정해줄까?' 문구",
        why: "지도까지 가는 길을 늘리고, 고르는 걸 강요하는 느낌을 줬습니다. 문구는 '추천 받아보기'로 바꿨습니다.",
      },
    ],
    process: { ai: [], human: [] },
    results: [
      { value: "0 → 6곳", label: "'용산 카페' 검색 결과 (검색 개선 전후)" },
      { value: "962 → 36곳", label: "첫 화면에 보여 주는 장소" },
    ],
    resultNote: "사용자 수는 측정하지 않았습니다. 지인들의 반응은 숫자가 아닌 참고 의견으로만 씁니다.",
    learned: [
      "좋은 추천은 화면, 데이터, 관리 도구, 검색 품질, 큐레이션 기준이 함께 맞아야 나옵니다.",
      "AI는 모델을 드러내기보다, 왜 이 곳을 추천하는지 설명하고 다시 추천받게 하는 흐름이 중요했습니다.",
    ],
    links: [
      { label: "서비스", href: "https://jw-map-project.vercel.app" },
      { label: "GitHub", href: "https://github.com/JJongW/JWMAP" },
    ],
  },

  // 출처: Nower/.claude/plans/marketing/2026-06-15_linkedin_nower_ko.md, marketing/blog/01_planning.md·04_dev_architecture.md,
  // .claude/plans/brand/01-foundation.md, docs/decisions/2026-03-23_testflight-qa-sprint.md, PR #87, git log
  {
    id: "nower",
    title: "Nower",
    tagline: "일정의 개수가 아니라 짜임을 보는 일정 앱",
    context: "개인 프로젝트",
    period: "2025.03 – 2026.10",
    team: "혼자",
    role: "기획과 iOS, macOS 개발을 혼자 했습니다.",
    tags: ["iOS", "macOS", "앱 스토어 출시"],
    problem: [
      "군 복무 중에는 구글 캘린더 연동을 쓸 수 없었고, 다른 캘린더는 예약된 일정을 보는 것 말고는 마땅치 않았습니다.",
      "직접 만들어 1.0을 냈지만, 다른 일정 앱과 크게 다르지 않았습니다.",
    ],
    decisions: [
      {
        title: "앱이 답할 질문을 바꿈",
        body: "'오늘 일정이 몇 개야?'가 아니라 '오늘 나, 얼마나 무리하고 있지?'에 답하는 앱으로 방향을 바꿨습니다. 바쁨은 일정의 개수가 아니라 짜임에서 온다고 봤습니다.",
      },
      {
        title: "일정의 빽빽함은 AI가 아니라 규칙으로 계산",
        body: "근거를 보여 줄 수 있고, 기기 안에서 바로 계산되며, 같은 일정이면 늘 같은 결과가 나오게 하려고 했습니다.",
      },
    ],
    cuts: [
      {
        what: "여유 계산 엔진, 체감 기록, 월간 에너지 리포트",
        why: "실제 사용자의 문제에서 출발하지 않은, 해석만 덧붙이는 기능이라고 판단해 뺐습니다.",
      },
    ],
    process: {
      ai: ["코드 작성 보조 (커밋 364개 중 161개를 Claude와 함께 작성)"],
      human: ["테스트 배포(TestFlight)에서 나온 문제 5건을 고칠 순서와 범위"],
    },
    results: [
      { value: "1.2.0", label: "앱 스토어에 출시한 iOS 버전" },
      { value: "5건", label: "테스트 배포 점검에서 찾아 고친 문제" },
    ],
    resultNote: "다운로드 수와 사용자 수는 아직 정리하지 못했습니다.",
    learned: [
      "만들고 나서야 다른 앱과 다르지 않다는 걸 깨달았습니다. 무엇에 답하는 앱인지부터 정해야 했습니다.",
      "실제 사용자 문제에서 출발하지 않은 기능은 결국 빼게 됐습니다.",
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/kr/app/nower/id6743954536" },
      { label: "GitHub", note: "비공개 레포" },
    ],
  },

  // 출처: AKKIN_iOS/docs/brand/positioning.md·positioning.html, docs/superpowers/specs/2026-10-30-akkin-rebrand-design.md,
  // docs/reports/roundtable/round-brief.md, README.md, git log
  {
    id: "akkin",
    title: "아낀거지",
    tagline: "지금 사도 되는지 답해 주는 소비 습관 앱",
    context: "2024 팀 프로젝트, 2026 혼자 리브랜딩",
    period: "2024.07 – 2026.11",
    team: "2024 팀 개발, 2026 혼자",
    role: "2024년에는 iOS 개발(Apple 로그인, 네트워크, 저금통 화면). 2026년에는 혼자 기획부터 다시 했습니다.",
    tags: ["iOS", "금융 UX"],
    problem: [
      "통장 잔액은 쓸 수 있는 돈이 아닙니다. 잔액만 보고 샀다가 월급날 열흘 전에 바닥납니다.",
      "기존 가계부는 이미 쓴 돈만 보여 주고, '지금 사도 되는지'에는 답하지 않습니다.",
    ],
    problemLimit: "타깃 사용자는 가상 인물로 세운 가설이고, 아직 인터뷰로 확인하지 않았습니다.",
    decisions: [
      {
        title: "대표 기능은 '사도 돼?' 판정",
        body: "AI가 아니라 정해진 규칙으로 지금 사도 되는지 답하게 했습니다.",
      },
      {
        title: "참은 금액만 저금통에",
        body: "쓴 돈을 기록하는 대신, 사지 않고 참은 금액을 세어 저금통에 쌓게 했습니다.",
      },
      {
        title: "서버 없이 기기에만 저장",
        body: "돈 기록을 기기 밖으로 보내지 않게 했습니다.",
      },
    ],
    cuts: [
      { what: "홈 탭", why: "버튼만 누르라고 하는 화면처럼 느껴졌습니다." },
      {
        what: "결제 문자 보기 (1.0에서 숨김)",
        why: "판정에 쓰이지 않아 카드 앱 알림과 다를 게 없었고, 앱 심사 때 설명할 부담만 늘었습니다.",
      },
      { what: "설치된 앱 알아보기", why: "앱 심사에 걸릴 위험이 있어 실험 단계로 내렸습니다." },
    ],
    process: {
      ai: [
        "코드 작성 보조",
        "출시 전 가상 토론으로 기획의 빈틈 찾기 (기획을 모르는 검토자 역할)",
      ],
      human: ["타깃 사용자 확정", "가상 토론의 결론은 조건부로만 받아들이기"],
    },
    results: [],
    resultNote: "설문(목표 30명)과 테스트 배포 계획은 세웠지만 아직 결과가 없습니다.",
    learned: [],
    links: [{ label: "GitHub", note: "비공개 레포" }],
  },

  // 출처: jw_portpolio/design/v2-scene-composition.html:185(수상), DodamDodam-Swift 코드·git log,
  // GitHub Impact-dodamdodam 조직. 상세 문제 정의, 판단, 회고 기록은 찾지 못함.
  {
    id: "dodam",
    title: "DodamDodam",
    tagline: "산후우울과 정보 단절을 겪는 초보 임산부를 위한 앱",
    context: "2023 DTech 기술디자인 공모전",
    period: "2023",
    team: "팀 프로젝트 (iOS, 백엔드)",
    role: "iOS 개발과 UX 기획을 맡았습니다.",
    tags: ["iOS", "UX 기획", "수상"],
    problem: ["초보 임산부가 산후우울과 정보 단절을 겪습니다."],
    problemLimit: "당시의 자세한 문제 정의 기록은 아직 찾지 못했습니다.",
    decisions: [],
    process: { ai: [], human: [] },
    results: [{ value: "협의회장상", label: "2023 DTech 기술디자인 공모전 (한국사회복지협의회장상)" }],
    learned: [],
    links: [{ label: "GitHub", note: "비공개 레포" }],
  },
];

export function getCaseById(id: string) {
  return cases.find((c) => c.id === id);
}
