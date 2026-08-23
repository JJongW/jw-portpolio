import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import "../styles/articles.css";
import "../styles/card.css";

export default function Articles() {
  return (
    <section className="band" id="articles">
      <h2 className="h2 gutter" style={{ paddingBottom: "var(--sp-40)" }}>종원의 아티클</h2>
      <div className="cards-grid gutter">
        {articles.map((a) =>
          a.soon ? (
            <article key={a.id} className={`card c--${a.tone} card--soon`}>
              <div className="kicker">{a.kicker}</div>
              <h3>{a.title}</h3>
              <p className="desc">{a.desc}</p>
              <div className="meta"><span>—</span><span>—</span></div>
            </article>
          ) : (
            <Link key={a.id} to={`/article/${a.id}`} className={`card c--${a.tone}`}>
              <div className="kicker">{a.kicker}</div>
              <h3>{a.title}</h3>
              <p className="desc">{a.desc}</p>
              <div className="meta">
                <span>약 {a.readMinutes}분</span>
                <span>읽기 ↗</span>
              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}
