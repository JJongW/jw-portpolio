import Reveal from "./Reveal";
import "../styles/hero.css";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-inner gutter">
        <Reveal className="hero-top">
          <span className="badge">Full-Stack Product Developer</span>
          <p className="hero-note">
            iOS로 시작해 제품 전체를 만든다.
            <br />
            기획·UX·디자인·개발까지 혼자 끝까지 간다.
          </p>
        </Reveal>
        <div className="hero-main">
          <Reveal as="h1" className="hero-title" delay={1}>
            문제를
            <br />
            먼저
            <br />
            정의한다
          </Reveal>
          <Reveal as="figure" className="hero-art" delay={2}>
            <img
              src="/assets/portpolio_asset/human_take_photo.png"
              width={464}
              height={464}
              alt="카메라를 든 사람 일러스트"
            />
          </Reveal>
        </div>
      </div>
    </header>
  );
}
