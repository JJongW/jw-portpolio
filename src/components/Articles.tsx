import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Reveal, { revealMotionProps } from "./Reveal";
import { articles } from "../data/articles";
import "../styles/articles.css";
import "../styles/card.css";

// `Link` isn't a plain HTML tag, so it can't go through Reveal's `as` prop
// (which only knows `motion`'s built-in intrinsic-element components).
// `motion.create` wraps it directly so the real anchor navigates via the
// router while still carrying the same reveal timing as every other tile.
const MotionLink = motion.create(Link);

export default function Articles() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="band" id="articles">
      <Reveal
        as="h2"
        className="h2 gutter"
        style={{ paddingBottom: "var(--sp-40)" }}
      >
        생각의 기록
      </Reveal>
      <div className="cards-grid gutter">
        {articles.map((a, i) => {
          const delay = (i % 4) as 0 | 1 | 2 | 3;
          if (a.soon) {
            return (
              <Reveal
                as="article"
                key={a.id}
                className={`card c--${a.tone} card--soon`}
                delay={delay}
              >
                <div className="kicker">{a.kicker}</div>
                <h3>{a.title}</h3>
                <p className="desc">{a.desc}</p>
                <div className="meta">
                  <span>—</span>
                  <span>—</span>
                </div>
              </Reveal>
            );
          }
          const cardBody = (
            <>
              {a.heroImage && (
                <div className="card-cover">
                  <img src={a.heroImage} alt="" aria-hidden="true" />
                </div>
              )}
              <div className="kicker">{a.kicker}</div>
              <h3>{a.title}</h3>
              <p className="desc">{a.desc}</p>
              <div className="meta">
                <span>약 {a.readMinutes}분</span>
                <span>읽기 ↗</span>
              </div>
            </>
          );
          return reduceMotion ? (
            <Link
              to={`/article/${a.id}`}
              key={a.id}
              className={`card c--${a.tone}`}
            >
              {cardBody}
            </Link>
          ) : (
            <MotionLink
              to={`/article/${a.id}`}
              key={a.id}
              className={`card c--${a.tone}`}
              {...revealMotionProps(delay)}
            >
              {cardBody}
            </MotionLink>
          );
        })}
      </div>
    </section>
  );
}
