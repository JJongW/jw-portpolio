import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../styles/cursor.css";

// 마우스가 있는 화면에서만 켜는 작은 점 커서. 지연 없이 따라오고, 누를 수 있는 곳에서만 커진다.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    dot.current?.classList.remove("is-link");
  }, [pathname]);

  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches) return;
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      root.classList.add("has-cursor");
      if (!dot.current) return;
      dot.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      dot.current.classList.toggle("is-link", !!(e.target as Element).closest("a,button,.work-track .card"));
    };
    const onLeave = () => root.classList.remove("has-cursor");
    addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);

  return <div ref={dot} className="cur" aria-hidden="true"><i /></div>;
}
