import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  motion,
} from "framer-motion";
import Reveal from "./Reveal";
import "../styles/about.css";

const PRINCIPLES = [
  {
    n: "01",
    title: "문제부터 의심한다",
    desc: "기능이 아니라 사용자의 맥락을 먼저 정의한다.",
    tone: "p--brand",
  },
  {
    n: "02",
    title: "혼자 끝까지 간다",
    desc: "기획·UX·디자인·개발·데이터·운영까지 직접 세운다.",
    tone: "p--white",
  },
  {
    n: "03",
    title: "실패를 감추지 않는다",
    desc: "조용한 실패를 시끄럽게 만들어 표면으로 끌어올린다.",
    tone: "p--sand",
  },
] as const;

const MAX_RADIUS = 48;

export default function About() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const springVelocity = useSpring(velocity, { stiffness: 300, damping: 40 });
  const radius = useTransform(springVelocity, (v) =>
    Math.min(MAX_RADIUS, Math.abs(v) * 0.12),
  );
  const borderRadius = useTransform(
    radius,
    (r) => `0 0 ${r.toFixed(1)}px ${r.toFixed(1)}px`,
  );

  return (
    <motion.section
      className="band"
      id="about"
      style={reduceMotion ? undefined : { borderRadius }}
    >
      <div className="split gutter">
        <Reveal as="h2" className="h2">
          사고하는 방식에 대한 태도
        </Reveal>
        <div className="principles">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              as="article"
              key={p.n}
              className={`principle ${p.tone}`}
              delay={(i + 1) as 1 | 2 | 3}
            >
              <div className="n">{p.n}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
