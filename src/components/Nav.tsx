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
  const [hidden, setHidden] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    if (!isHome) {
      setHidden(false);
      return;
    }

    function sync() {
      const y = window.scrollY + innerHeight * 0.35;
      let active = -1; // 첫 화면에서는 아무 메뉴도 강조하지 않는다
      let best = -1;
      LINKS.forEach((link, i) => {
        if (link.href === "#contact") return;
        const target = document.querySelector(link.href);
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        if (top <= y && top > best) {
          best = top;
          active = i;
        }
      });
      // 푸터는 화면에 고정되어 있어 위치로 판정할 수 없다. 문서 끝에 닿았을 때만 Contact.
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 80;
      const contact = LINKS.length - 1;
      if (atEnd) active = contact;
      setActiveIndex(active);
      setHidden(false);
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
            onClick={
              isHome && link.href === "#contact"
                ? (e) => {
                    e.preventDefault();
                    scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
                  }
                : undefined
            }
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
