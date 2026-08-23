import { useEffect, useRef, useState } from "react";
import { useThemeToggle } from "../hooks/useThemeToggle";
import "../styles/nav.css";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#articles", label: "Articles" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { theme, toggle } = useThemeToggle();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hidden, setHidden] = useState(true);
  const ticking = useRef(false);

  useEffect(() => {
    function sync() {
      const y = window.scrollY + innerHeight * 0.35;
      let active = 0;
      let best = -1;
      LINKS.forEach((link, i) => {
        const target = document.querySelector(link.href);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        if (top <= y && top > best) {
          best = top;
          active = i;
        }
      });
      setActiveIndex(active);
      setHidden(window.scrollY < 80);
    }

    function onScroll() {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => {
          sync();
          ticking.current = false;
        });
      }
    }

    sync();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${hidden ? " nav--hidden" : ""}`} aria-label="주요">
      <a className="nav-wm" href="#top">SHIN JONGWON</a>
      <div className="nav-links">
        {LINKS.map((link, i) => (
          <a key={link.href} href={link.href} className={i === activeIndex ? "is-active" : undefined}>
            {link.label}
          </a>
        ))}
      </div>
      <button
        className="nav-toggle"
        type="button"
        aria-pressed={theme === "dark"}
        onClick={toggle}
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
