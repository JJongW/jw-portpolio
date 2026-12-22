import { Link, useNavigate } from "react-router-dom";
import CardCover from "./CardCover";
import { workItems } from "../data/work";
import "../styles/work.css";
import "../styles/card.css";

export default function Work() {
  const navigate = useNavigate();

  return (
    <section className="work-wrap" id="work">
      <div className="work-pin">
        <h2 className="h2 gutter">
          고민해보면서 프로덕트로
          <br />
          만들어본 경험
        </h2>
        <div className="work-track gutter">
          {workItems.slice(0, 2).map((item) => (
            <article
              key={item.id}
              className="card c--white"
              onClick={(e) => {
                if (item.caseId && !(e.target as Element).closest("a")) navigate(`/case/${item.caseId}`);
              }}
            >
              <CardCover id={item.id} />
              <div className="kicker">{item.kicker}</div>
              <h3>{item.title}</h3>
              <p className="desc">{item.desc}</p>
              <div className="meta">
                <span>{item.meta}</span>
                {item.caseId ? (
                  <Link to={`/case/${item.caseId}`}>{item.linkLabel}</Link>
                ) : (
                  <a href={item.linkHref} target="_blank" rel="noopener">
                    {item.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
          <article className="card c--white card--soon">
            <div className="card-cover" aria-hidden="true">
              <span>준비 중</span>
            </div>
            <div className="kicker">03 — 최종 프로젝트</div>
            <h3>준비 중</h3>
            <p className="desc">4차 기간에 만들어 같은 케이스 형식으로 채웁니다.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
