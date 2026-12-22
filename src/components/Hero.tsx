import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HeroBg from "./HeroBg";
import "../styles/hero.css";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textFade = useTransform(scrollYProgress, [0.2, 0.7], [1, 0]);

  const rise = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24, filter: "blur(10px)" } as const),
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <header className="hero" ref={ref}>
      <HeroBg />
      <motion.div className="h-copy" style={reduce ? undefined : { y: textY, opacity: textFade }}>
        <motion.p className="h-name" {...rise(0.05)}>PO 신종원</motion.p>
        <motion.h1 className="h-title" {...rise(0.15)}>
          <span>불편함을 오래 관찰하고</span>
          <span>제품으로 검증합니다</span>
        </motion.h1>
        <motion.p className="h-desc" {...rise(0.3)}>
          사용자의 막힘을 문제로 정의하고, 구현 가능한 구조로 바꾸며 직접 검증합니다.
        </motion.p>
        <motion.ul className="h-skills" aria-label="대표 역량" {...rise(0.35)}>
          <li>사용자 문제 정의</li>
          <li>기획부터 출시까지</li>
          <li>AI와 나눠 일하기</li>
        </motion.ul>
        <motion.p className="h-proof" {...rise(0.38)}>
          <span>Roam 현장 테스트 10명</span>
          <span>Nower · 아낀거지 App Store 출시</span>
          <span>해커톤 · 공모전 수상 6회</span>
        </motion.p>
        <motion.div className="h-actions" {...rise(0.4)}>
          <a className="h-btn" href="#work">프로젝트 보기</a>
        </motion.div>
      </motion.div>
    </header>
  );
}
