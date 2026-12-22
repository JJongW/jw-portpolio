import { Link } from "react-router-dom";
import { workItems } from "../data/work";
import "../styles/more-work.css";

export default function MoreWork() {
  return (
    <section className="more-work gutter" aria-labelledby="more-work-title">
      <h2 id="more-work-title">그 밖의 프로젝트</h2>
      <ul>
        {workItems.slice(2).map((item) => (
          <li key={item.id}>
            <Link to={`/case/${item.caseId}`}>
              <strong>{item.title}</strong>
              <span>{item.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
