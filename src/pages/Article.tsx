import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { articles, getArticleById } from "../data/articles";
import Nav from "../components/Nav";
import Grain from "../components/Grain";
import Reveal from "../components/Reveal";
import "../styles/article.css";

type Heading = { id: string; text: string };

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const article = id ? getArticleById(id) : undefined;
  const readable = useMemo(() => articles.filter((a) => !a.soon), []);
  const articleIndex = readable.findIndex((a) => a.id === id);
  const prevArticle = articleIndex > 0 ? readable[articleIndex - 1] : undefined;
  const nextArticle =
    articleIndex >= 0 && articleIndex < readable.length - 1
      ? readable[articleIndex + 1]
      : undefined;
  const proseRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeHeading, setActiveHeading] = useState(0);

  useEffect(() => {
    if (!article?.title) return;

    const originalTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const originalDescription = meta?.getAttribute("content") ?? null;

    document.title = `${article.title} — 종원의 아티클`;
    if (meta && article.desc) meta.setAttribute("content", article.desc);

    return () => {
      document.title = originalTitle;
      if (meta && originalDescription !== null)
        meta.setAttribute("content", originalDescription);
    };
  }, [article]);

  useEffect(() => {
    const prose = proseRef.current;
    if (!prose) return;
    const heads = Array.from(prose.querySelectorAll("h2")).map((h) => ({
      id: h.id,
      text: h.textContent ?? "",
    }));
    setHeadings(heads);
  }, [article]);

  useEffect(() => {
    const prose = proseRef.current;
    if (!prose) return;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const top = prose!.getBoundingClientRect().top + scrollY;
        const len = prose!.offsetHeight - innerHeight * 0.65;
        const p = len > 0 ? (scrollY - top + innerHeight * 0.35) / len : 0;
        setProgress(Math.max(0, Math.min(1, p)));

        const y = scrollY + 180;
        let active = 0;
        const heads = Array.from(prose!.querySelectorAll("h2"));
        heads.forEach((h, i) => {
          if (h.getBoundingClientRect().top + scrollY <= y) active = i;
        });
        setActiveHeading(active);
        ticking = false;
      });
    }
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [article]);

  const progressPercent = useMemo(() => `${progress * 100}%`, [progress]);

  if (!id || !article || !article.bodyHtml) {
    return <Navigate to="/#articles" replace />;
  }

  return (
    <>
      <Grain />
      <Nav />
      <div className="progress" aria-hidden="true">
        <i style={{ width: progressPercent }} />
      </div>
      <div className="frame frame--light" id="top">
        <div className="gutter">
          <header className="a-hero">
            <a className="a-back" href="/#articles">
              ← 종원의 아티클
            </a>
            <div className="a-head">
              <Reveal as="span" className="a-kicker" delay={1}>
                {article.kicker.replace(/^\d+\s*[—-]\s*/, "")}
              </Reveal>
              <Reveal as="h1" className="a-title" delay={1}>
                <span dangerouslySetInnerHTML={{ __html: article.title }} />
              </Reveal>
              {article.dek && (
                <Reveal as="p" className="a-dek" delay={2}>
                  {article.dek}
                </Reveal>
              )}
              <Reveal className="a-meta" delay={2}>
                <span className="a-meta-line">
                  <span>2026.08</span>
                  <i className="dot" />
                  <span>읽는 데 약 {article.readMinutes}분</span>
                </span>
                {article.tags && article.tags.length > 0 && (
                  <span className="a-tags">
                    {article.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                )}
              </Reveal>
            </div>
            {article.heroImage && (
              <Reveal as="figure" className="a-figure" delay={3}>
                <img src={article.heroImage} alt="아티클 대표 이미지" />
              </Reveal>
            )}
          </header>

          <div className="a-layout">
            <article
              className="prose"
              ref={proseRef}
              dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
            />
            <aside className="toc" aria-label="목차">
              {headings.length > 0 && (
                <>
                  <h4>목차</h4>
                  <ol>
                    {headings.map((h, i) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className={
                            i === activeHeading ? "is-active" : undefined
                          }
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </aside>
          </div>

          {(prevArticle || nextArticle) && (
            <nav className="a-pagenav" aria-label="이전·다음 아티클">
              {prevArticle ? (
                <Link
                  className="a-pagenav-link is-prev"
                  to={`/article/${prevArticle.id}`}
                >
                  <span className="a-pagenav-dir">← 이전 글</span>
                  <span className="a-pagenav-title">{prevArticle.title}</span>
                </Link>
              ) : (
                <span className="a-pagenav-link is-empty" aria-hidden="true" />
              )}
              {nextArticle ? (
                <Link
                  className="a-pagenav-link is-next"
                  to={`/article/${nextArticle.id}`}
                >
                  <span className="a-pagenav-dir">다음 글 →</span>
                  <span className="a-pagenav-title">{nextArticle.title}</span>
                </Link>
              ) : (
                <span className="a-pagenav-link is-empty" aria-hidden="true" />
              )}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
