import Reveal from "./Reveal";
import "../styles/hero.css";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-inner gutter">
        <Reveal className="hero-top">
          <span className="badge">Problem to Product</span>
          <p className="hero-note">
            사용자의 막힘을 문제로 정의하고,
            <br />
            구현 가능한 구조로 바꾸며 직접 검증합니다.
          </p>
        </Reveal>
        <div className="hero-main">
          <Reveal as="h1" className="hero-title" delay={1}>
            불편함을
            <br />
            오래 관찰하고
            <br />
            제품으로 검증합니다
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
