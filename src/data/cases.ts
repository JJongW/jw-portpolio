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
];

export function getCaseById(id: string) {
  return cases.find((c) => c.id === id);
}
