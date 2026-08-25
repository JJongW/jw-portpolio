import Reveal from "./Reveal";
import { journeyItems } from "../data/journey";
import "../styles/journey.css";

export default function Journey() {
  return (
    <section className="band--tight" id="attempts">
      <Reveal as="figure" className="attempts-cover gutter">
        <img
          src="/assets/cover/people4_talk_mb.png"
          alt=""
          aria-hidden="true"
        />
      </Reveal>
      <Reveal
        as="h2"
        className="h2 gutter"
        style={{ paddingBottom: "var(--sp-40)" }}
      >
        시도와 검증
      </Reveal>
      <div className="bento gutter">
        {journeyItems.map((item, i) => (
          <Reveal
            as="article"
            key={item.id}
            className={`bento-tile c--${item.tone}`}
            delay={(i % 4) as 0 | 1 | 2 | 3}
          >
            <div className="tl-year">{item.year}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-desc">{item.desc}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
