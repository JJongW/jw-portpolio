import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useThemeToggle } from "../hooks/useThemeToggle";
import "../styles/nav.css";

const LINKS = [
  { href: "#thinking", label: "Thinking" },
  { href: "#work", label: "Product" },
  { href: "#attempts", label: "Attempts" },
  { href: "#articles", label: "Articles" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { theme, toggle } = useThemeToggle();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [activeIndex, setActiveIndex] = useState(0);
  const [hidden, setHidden] = useState(true);
  const ticking = useRef(false);

  useEffect(() => {
    if (!isHome) {
      setHidden(false);
      return;
    }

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
      setHidden(window.scrollY < 150);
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
  }, [isHome]);

  return (
    <nav className={`nav${hidden ? " nav--hidden" : ""}`} aria-label="주요">
      <a className="nav-wm" href={isHome ? "#top" : "/#top"}>
        SHIN JONGWON
      </a>
      <div className="nav-links">
        {LINKS.map((link, i) => (
          <a
            key={link.href}
            href={isHome ? link.href : `/${link.href}`}
            className={isHome && i === activeIndex ? "is-active" : undefined}
          >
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
