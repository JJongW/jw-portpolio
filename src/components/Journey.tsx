import { journeyItems } from "../data/journey";
import "../styles/journey.css";

export default function Journey() {
  return (
    <section className="band--tight" id="journey">
      <h2 className="h2 gutter" style={{ paddingBottom: "var(--sp-40)" }}>여정</h2>
      <div className="bento gutter">
        {journeyItems.map((item) => (
          <article key={item.id} className={`bento-tile c--${item.tone}`}>
            <div className="tl-year">{item.year}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-desc">{item.desc}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
