import { useEffect, useRef, useState } from "react";
import "../styles/footer.css";

export default function Footer() {
  const footRef = useRef<HTMLElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !footRef.current) return;
    const el = footRef.current;
    const observer = new ResizeObserver(() => setSpacerHeight(el.offsetHeight));
    observer.observe(el);
    setSpacerHeight(el.offsetHeight);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        id="foot-spacer"
        aria-hidden="true"
        style={{ height: spacerHeight }}
      />
      <footer className="foot" id="contact" ref={footRef}>
        <div className="foot-wm" aria-hidden="true">
          <span>SHIN</span>
          <span>JONGWON</span>
        </div>
        <div className="foot-top">
          <small className="foot-copy">© 2026 Shin Jongwon</small>
          <div className="foot-cols">
            <nav className="foot-col" aria-label="메뉴">
              <h4>Menu</h4>
              <a href="#work">Work</a>
              <a href="#attempts">Attempts</a>
              <a href="#articles">Articles</a>
              <a href="#about">About</a>
            </nav>
            <nav className="foot-col" aria-label="더 보기">
              <h4>More</h4>
              <a
                href="https://github.com/JJongW"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
              <a href="https://velog.io/" target="_blank" rel="noopener">
                Velog
              </a>
            </nav>
            <nav className="foot-col" aria-label="연락처">
              <h4>Contact</h4>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>
              <a href="mailto:shinjw4675@gmail.com">Email</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
