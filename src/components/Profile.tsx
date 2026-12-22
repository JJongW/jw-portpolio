import Reveal from "./Reveal";
import "../styles/profile.css";

export default function Profile() {
  return (
    <section className="profile band" id="about">
      <div className="profile-grid gutter">
        <Reveal className="profile-kicker">
          <span>About</span>
        </Reveal>
        <Reveal as="div" className="profile-copy" delay={1}>
          <h2>
            하나의 직무명보다,
            <br />
            문제를 제품으로 바꾸는 방식으로 저를 설명하고 싶습니다.
          </h2>
          <p>
            시각장애인 직장인의 소통, 초보 임산부의 정보 단절, 전시
            방문자의 선택 어려움처럼 정보와 기능이 있어도 실제 사용자에게
            닿지 않는 지점을 제품 경험으로 이어보려 했습니다.
          </p>
          <p>
            쓰는 도구는 Claude Code, React와 Next.js, Supabase, iOS(Swift)입니다.
            AI에게는 초안, 코드, 점검을 맡기고, 무엇을 왜 만들고 무엇을 뺄지는
            제가 정합니다.
          </p>
          <p>
            처음에는 하드웨어와 앱을 연결하며 작동하는 결과물을 만드는 데
            집중했고, 이후 운영 중인 앱, 지도 서비스, 캘린더 앱, AI 도슨트와
            전시 동행 서비스까지 만들며 사용자 흐름과 운영 구조를 함께 보는
            쪽으로 관심이 확장되었습니다.
          </p>
          <p>
            장교 복무와 학생회, 동아리 활동을 거치며 좋은 결과물은 혼자
            만드는 것이 아니라는 것도 배웠습니다. 제한된 시간과 자원 안에서
            우선순위를 정하고, 다른 관점을 가진 사람들과 목표를 맞추며, 맡은
            일을 끝까지 책임지는 태도를 중요하게 생각합니다.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
