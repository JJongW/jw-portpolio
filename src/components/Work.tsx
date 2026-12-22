import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import CardCover from "./CardCover";
import { workItems } from "../data/work";
import "../styles/work.css";
import "../styles/card.css";

export default function Work() {
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState<number>();
  const [scrollable, setScrollable] = useState(0);

  const isNarrow =
    typeof window !== "undefined" && matchMedia("(max-width:900px)").matches;
  const disabled = reduceMotion || isNarrow;

  useLayoutEffect(() => {
    if (disabled) return;
    function layout() {
      const track = trackRef.current;
      if (!track || !track.parentElement) return;
      const s = Math.max(
        0,
        track.scrollWidth - track.parentElement.clientWidth,
      );
      setScrollable(s);
      setSectionHeight(s > 0 ? innerHeight + s : innerHeight);
    }
    layout();
    addEventListener("resize", layout, { passive: true });
    return () => removeEventListener("resize", layout);
  }, [disabled]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollable]);

  return (
    <section
      className="work-wrap"
      id="work"
      ref={sectionRef}
      style={disabled ? undefined : { height: sectionHeight }}
    >
      <div className="work-pin">
        <h2 className="h2 gutter">
          고민해보면서 프로덕트로
          <br />
          만들어본 경험
        </h2>
        <motion.div
          className="work-track gutter"
          ref={trackRef}
          style={disabled ? undefined : { x }}
        >
          {workItems.map((item) => (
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
        </motion.div>
      </div>
    </section>
  );
}
