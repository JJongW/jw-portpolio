# 신종원 포트폴리오

주니어 PO · 서비스 기획 지원용 포트폴리오 사이트입니다.

- 사이트: https://jw-portpolio.vercel.app
- 케이스: [Hatch](https://jw-portpolio.vercel.app/case/hatch) · [LAST ONE](https://jw-portpolio.vercel.app/case/lastone)

## 사이트 구성
| 위치 | 내용 |
| --- | --- |
| 첫 화면 | 이름, 직군, 한 줄 소개, 대표 역량 3개 |
| 프로젝트 | 카드 3칸 (1차 Hatch, 2차 LAST ONE, 최종 "준비 중") |
| 그 밖의 프로젝트 | Roam, Articket, Artner, 오늘 오디가?, Nower, 아낀거지, DodamDodam |
| 케이스 페이지 | 사용 시나리오, 문제, 판단, 과정(AI가 한 것 / 내가 정한 것), 결과, 배운 점, 링크 |
| 소개 · 연락 | 도구와 AI 사용 방식, 이메일, GitHub |

## AI 사용 지도
| 부분 | 만든 도구 | 쓴 프롬프트 · 스킬 | 사람이 결정한 것 |
| --- | --- | --- | --- |
| 첫 화면 | Claude Code, Aside | design-taste-frontend, 참고 화면을 주고 고치기 | 한 줄 소개, 포인트 색, 번짐 효과 빼기 |
| 디자인 규칙 | Claude Code | seed-design.io 참고 | 포인트 색 하나 |
| 케이스 글 | Claude Code, Aside | 이력서·발표 자료·저장소를 근거로 정리 | 사실 확인, 넣을 숫자, 뺄 내용 |
| 화면 점검 | Aside | 넓은 화면·휴대폰 캡처로 점검 | 어색한 곳 판단 |

## 문서
- [brand.md](brand.md): 나를 정리한 내용
- [DESIGN.md](DESIGN.md): 색, 글꼴, 크기, 여백, 하지 말 것
- [CLAUDE.md](CLAUDE.md): AI 작업 지침
- [AI 활용 기록](docs/AI활용기록.md): 시킨 말과 AI 실수를 잡은 사례
- [위임 로그](docs/위임로그/신종원.md)

## 실행
Vite + React + TypeScript로 만들고 Vercel에 배포합니다.

```bash
npm install
npm run dev     # 개발 서버
npm run build   # 빌드
npm test        # 테스트
```
