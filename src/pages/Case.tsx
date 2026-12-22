import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { cases, getCaseById } from "../data/cases";
import Nav from "../components/Nav";
import Grain from "../components/Grain";
import Reveal from "../components/Reveal";
import "../styles/article.css";
import "../styles/case.css";

// 케이스 상세 페이지. 시안이 나오기 전까지 아티클 페이지 스타일(article.css)을 빌려 쓴다.
// 새 디자인이 확정되면 case.css만 바꾸면 된다.
// 근거가 없어 비워 둔 칸. 지어내지 않고 비어 있다고 보여 준다.
function Empty() {
  return <p className="case-empty">아직 정리하지 못했습니다.</p>;
}

export default function Case() {
  const { id } = useParams<{ id: string }>();
  const study = id ? getCaseById(id) : undefined;
  const index = cases.findIndex((c) => c.id === id);
  const next = index >= 0 ? cases[(index + 1) % cases.length] : undefined;

  useEffect(() => {
    if (!study) return;
    const original = document.title;
    document.title = `${study.title} — 프로젝트 케이스`;
    return () => {
      document.title = original;
    };
  }, [study]);

  if (!study) return <Navigate to="/#work" replace />;

  return (
    <>
      <Grain />
      <Nav />
      <div className="frame frame--light" id="top">
        <div className="gutter">
          <div className="a-col">
            <header className="a-hero">
              <a className="a-back" href="/#work">
                ← 프로젝트
              </a>
              <div className="a-head">
                <Reveal as="h1" className="a-title" delay={1}>
                  {study.title}
                </Reveal>
                <Reveal className="a-meta" delay={2}>
                  <span>{study.context}</span>
                  <span>{study.period}</span>
                  <span>{study.team}</span>
                </Reveal>
                <Reveal as="p" className="a-dek" delay={2}>
                  {study.tagline}
                </Reveal>
              </div>
            </header>

            <article className="prose case">
              <p className="lead">
                <strong>내 역할</strong> {study.role}
              </p>

              <h2>1. 문제</h2>
              <ul>
                {study.problem.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {study.problemLimit && (
                <div className="note">
                  <b>아직 확인하지 못한 것</b>
                  {study.problemLimit}
                </div>
              )}

              <h2>2. 내 판단</h2>
              {study.decisions.length === 0 && !study.cuts?.length && <Empty />}
              {study.decisions.map((d) => (
                <div key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              ))}
              {study.cuts && study.cuts.length > 0 && (
                <>
                  <h3>뺀 것과 이유</h3>
                  <ul>
                    {study.cuts.map((c) => (
                      <li key={c.what}>
                        <strong>{c.what}</strong> {c.why}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h2>3. 과정</h2>
              {study.process.ai.length === 0 &&
                study.process.human.length === 0 &&
                !study.process.note && <Empty />}
              {(study.process.ai.length > 0 || study.process.human.length > 0) && (
              <div className="case-split">
                <div>
                  <h3>AI가 한 것</h3>
                  <ul>
                    {study.process.ai.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>내가 정한 것</h3>
                  <ul>
                    {study.process.human.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
              )}
              {study.process.note && <p>{study.process.note}</p>}

              <h2>4. 결과</h2>
              {study.results.length === 0 && !study.resultNote && <Empty />}
              {study.results.length > 0 && (
              <dl className="case-stats">
                {study.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              )}
              {study.resultNote && (
                <div className="note">
                  <b>숫자를 읽을 때</b>
                  {study.resultNote}
                </div>
              )}

              <h2>5. 배운 점</h2>
              {study.learned.length === 0 && <Empty />}
              <ul>
                {study.learned.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <h2>6. 링크</h2>
              <ul className="case-links">
                {study.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href} target="_blank" rel="noopener">
                        {l.label} ↗
                      </a>
                    ) : (
                      <span>
                        {l.label}
                        {l.note && ` (${l.note})`}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </article>

            {next && next.id !== study.id && (
              <nav className="a-pagenav" aria-label="다음 케이스">
                <span className="a-pagenav-link is-prev is-empty" />
                <Link className="a-pagenav-link is-next" to={`/case/${next.id}`}>
                  <span className="a-pagenav-dir">다음 케이스 →</span>
                  <span className="a-pagenav-title">{next.title}</span>
                </Link>
              </nav>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
