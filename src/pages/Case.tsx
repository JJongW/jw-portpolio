import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cases, getCaseById, type CaseStudy } from "../data/cases";
import { caseMedia, type CaseMedia } from "../data/caseMedia";
import Nav from "../components/Nav";
import Grain from "../components/Grain";
import Reveal from "../components/Reveal";
import "../styles/case.css";

// 제품 소개 페이지 구성: 큰 히어로 → 한 문장 → 문제 → 판단(쌓이는 카드) → 덜어낸 것
// → 과정 → 큰 숫자 → 배운 점 → 링크. 데이터(cases.ts)의 문장은 바꾸지 않는다.

// 근거가 없어 비워 둔 칸. 지어내지 않고 비어 있다고 보여 준다.
function Empty() {
  return <p className="cs-empty">아직 정리하지 못했습니다.</p>;
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

// 스크롤에 맞춰 단어가 하나씩 진해지는 문장
function ScrollSentence({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p className="cs-sentence" ref={ref}>
      {reduce
        ? text
        : words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
    </p>
  );
}

function Hero({ study, media }: { study: CaseStudy; media?: CaseMedia }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const demo = study.links.find((l) => l.href && l.label !== "GitHub");

  return (
    <header className="cs-hero">
      <a className="cs-back" href="/#work">← 프로젝트</a>
      <Reveal as="p" className="cs-kicker">{study.context}</Reveal>
      <Reveal as="h1" className="cs-title" delay={1}>{study.title}</Reveal>
      <Reveal as="p" className="cs-tagline" delay={2}>{study.tagline}</Reveal>
      <Reveal className="cs-meta" delay={3}>
        <span>{study.period}</span>
        <span>{study.team}</span>
        {study.tags.map((t) => <span key={t}>{t}</span>)}
      </Reveal>
      {demo && (
        <a className="cs-cta" href={demo.href} target="_blank" rel="noopener">
          직접 써 보기 ↗
        </a>
      )}
      {media && (
        <motion.figure ref={ref} className={`cs-device cs-device--${media.kind}`} style={reduce ? undefined : { scale }}>
          <div className="cs-screen">
            <img src={media.hero.src} alt={`${study.title} 화면: ${media.hero.caption}`} />
          </div>
          <figcaption>{media.hero.caption}</figcaption>
        </motion.figure>
      )}
    </header>
  );
}

export default function Case() {
  const { id } = useParams<{ id: string }>();
  const study = id ? getCaseById(id) : undefined;
  const index = cases.findIndex((c) => c.id === id);
  const next = index >= 0 ? cases[(index + 1) % cases.length] : undefined;
  const media = id ? caseMedia[id] : undefined;
  const [active, setActive] = useState("scenario");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const sync = () => {
      // 아래로 읽는 동안만 숨기고, 위로 올리면 다시 보여 준다.
      if (Math.abs(scrollY - last) < 4) return;
      setScrolled(scrollY > 600 && scrollY > last);
      last = scrollY;
    };
    addEventListener("scroll", sync, { passive: true });
    return () => removeEventListener("scroll", sync);
  }, []);

  useEffect(() => {
    if (!study) return;
    scrollTo(0, 0);
    const original = document.title;
    document.title = `${study.title} — 프로젝트 케이스`;
    return () => {
      document.title = original;
    };
  }, [study]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll(".cs-sec").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [id]);

  if (!study) return <Navigate to="/#work" replace />;

  const hasProcess = study.process.ai.length > 0 || study.process.human.length > 0;
  const sections = [
    ["scenario", "시나리오"],
    ["problem", "문제"],
    ["judge", "판단"],
    ["process", "과정"],
    ["result", "결과"],
    ["learned", "배운 점"],
  ];

  return (
    <div className={`cs${scrolled ? " cs--scrolled" : ""}`} key={study.id}>
      <Grain />
      <Nav />
      <main id="top">
        <Hero study={study} media={media} />

        <section className="cs-wrap cs-role">
          <p className="cs-eyebrow">맡은 일</p>
          <ScrollSentence text={study.role} />
        </section>

        <section className="cs-wrap cs-sec" id="scenario">
          <p className="cs-eyebrow">사용 시나리오</p>
          <h2 className="cs-h2 cs-h2--who">{study.scenario.who}</h2>
          <ol className="cs-scenario">
            {study.scenario.steps.map((s) => (
              <Reveal as="li" key={s.when}>
                <b>{s.when}</b>
                <p>{s.does}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="cs-wrap cs-sec" id="problem">
          <p className="cs-eyebrow">문제</p>
          <h2 className="cs-h2">불편했던 점</h2>
          <ol className="cs-problems">
            {study.problem.map((p, i) => (
              <Reveal as="li" key={p}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{p}</p>
              </Reveal>
            ))}
          </ol>
          {study.problemLimit && (
            <aside className="cs-limit">
              <b>아직 확인하지 못한 것</b>
              {study.problemLimit}
            </aside>
          )}
        </section>

        <section className="cs-dark cs-sec" id="judge">
          <div className="cs-wrap">
            <p className="cs-eyebrow">판단</p>
            <h2 className="cs-h2">정한 것과 이유</h2>
            {study.decisions.length === 0 && !study.cuts?.length && <Empty />}
            <div className="cs-stack">
              {study.decisions.map((d, i) => (
                <article className={`cs-card cs-card--${i % 3}`} key={d.title} style={{ top: 150 + i * 22 }}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </article>
              ))}
            </div>
            {study.cuts && study.cuts.length > 0 && (
              <>
                <h2 className="cs-h2 cs-h2--sub">뺀 것과 이유</h2>
                <div className="cs-bento">
                  {study.cuts.map((c) => (
                    <Reveal key={c.what} className="cs-tile">
                      <div >
                        <h3>{c.what}</h3>
                        <p>{c.why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {media && media.gallery.length > 0 && (
          <section className="cs-gallery" aria-label="제품 화면">
            <div className="cs-wrap">
              <p className="cs-eyebrow">화면</p>
              <h2 className="cs-h2">만든 화면</h2>
            </div>
            <div className={`cs-rail cs-rail--${media.kind}`}>
              {media.gallery.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.caption} loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="cs-wrap cs-sec" id="process">
          <p className="cs-eyebrow">과정</p>
          <h2 className="cs-h2">AI에게 맡긴 일,<br />제가 정한 일</h2>
          {!hasProcess && !study.process.note && <Empty />}
          {hasProcess && (
            <div className="cs-split">
              <Reveal className="cs-col">
                <h3>AI가 한 것</h3>
                <ul>{study.process.ai.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
              <Reveal className="cs-col cs-col--me" delay={1}>
                <h3>제가 정한 것</h3>
                <ul>{study.process.human.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            </div>
          )}
          {study.process.note && <p className="cs-body">{study.process.note}</p>}
        </section>

        <section className="cs-dark cs-sec" id="result">
          <div className="cs-wrap">
            <p className="cs-eyebrow">결과</p>
            <h2 className="cs-h2">확인한 결과</h2>
            {study.results.length === 0 && !study.resultNote && <Empty />}
            <dl className="cs-stats">
              {study.results.map((r) => (
                <Reveal key={r.label} className="cs-stat">
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </Reveal>
              ))}
            </dl>
            {study.resultNote && (
              <aside className="cs-limit">
                <b>숫자를 읽을 때</b>
                {study.resultNote}
              </aside>
            )}
          </div>
        </section>

        <section className="cs-wrap cs-sec" id="learned">
          <p className="cs-eyebrow">배운 점</p>
          <h2 className="cs-h2">배운 점</h2>
          {study.learned.length === 0 && <Empty />}
          {study.learned.map((t) => <ScrollSentence key={t} text={t} />)}
          <div className="cs-links">
            {study.links.map((l) =>
              l.href ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>
              ) : (
                <span key={l.label}>{l.label}{l.note && ` (${l.note})`}</span>
              ),
            )}
          </div>
        </section>

        {next && next.id !== study.id && (
          <Link className="cs-next" to={`/case/${next.id}`}>
            <small>다음 케이스</small>
            <strong>{next.title}</strong>
            <span>{next.tagline}</span>
          </Link>
        )}
      </main>

      <nav className="cs-local" aria-label="케이스 목차">
        <b>{study.title}</b>
        {sections.map(([sid, label]) => (
          <a key={sid} href={`#${sid}`} className={active === sid ? "is-active" : undefined}>{label}</a>
        ))}
      </nav>
    </div>
  );
}
