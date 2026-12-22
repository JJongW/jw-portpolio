import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { articles } from "../data/articles";
import "../styles/articles.css";

export default function Articles() {
  return (
    <section className="band" id="articles">
      <Reveal as="h2" className="h2 gutter" style={{ paddingBottom: "var(--sp-40)" }}>
        생각의 기록
      </Reveal>
      <div className="posts gutter">
        {articles.filter((a) => !a.soon).map((a) => (
          <Reveal key={a.id}>
            <Link className="post" to={`/article/${a.id}`}>
              <span className="post-kicker">{a.kicker}</span>
              <span className="post-main">
                <strong>{a.title}</strong>
                <span>{a.desc}</span>
              </span>
              <span className="post-time">약 {a.readMinutes}분</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
