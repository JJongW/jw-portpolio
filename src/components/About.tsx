import { useReducedMotion, motion } from "framer-motion";
import Reveal from "./Reveal";
import { useSeamRadius } from "../hooks/useSeamRadius";
import "../styles/about.css";

const PRINCIPLES = [
  {
    n: "01",
    title: "불편함을 오래 관찰합니다",
    desc: "겉으로 드러난 요청보다, 사용자가 어떤 상황에서 왜 막히는지를 먼저 봅니다.",
    tone: "p--brand",
    img: "/assets/cover/pen_note_mb.png",
  },
  {
    n: "02",
    title: "맥락을 서비스 구조로 바꿉니다",
    desc: "사용자 여정, 화면 흐름, 데이터 구조, 운영 방식을 연결해 생각을 구체화합니다.",
    tone: "p--white",
    img: "/assets/cover/man_study_mb.png",
  },
  {
    n: "03",
    title: "직접 만들고 다시 검증합니다",
    desc: "아이디어를 설명에서 끝내지 않고, 작게 만들고 사용 흐름 안에서 다시 고칩니다.",
    tone: "p--sand",
    img: "/assets/cover/study_alone_mb.png",
  },
] as const;

export default function About() {
  const reduceMotion = useReducedMotion();
  const borderRadius = useSeamRadius();

  return (
    <motion.section
      className="band"
      id="thinking"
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
              <img
                className="principle-art"
                src={p.img}
                alt=""
                aria-hidden="true"
              />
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
