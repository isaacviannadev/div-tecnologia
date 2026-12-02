"use client";

import Link from "next/link";
import { portfolioPage as s, projects } from "../content";
import { useLang } from "../lang-context";
import { Footer } from "./Footer";
import { RisingLines } from "./RisingLines";

export function PortfolioView() {
  const { t } = useLang();
  return (
    <>
      <header className="phero">
        <div className="wrap">
          <span className="kicker">{t(s.kicker)}</span>
          <h1 className="display">
            <RisingLines lines={[t(s.titleA), t(s.titleB)]} />
          </h1>
          <p className="lead">{t(s.lead)}</p>
        </div>
      </header>

      <section className="sec" style={{ paddingTop: "clamp(40px,6vh,72px)" }}>
        <div className="wrap">
          {projects.map((p, i) => (
            <article className="proj reveal" id={p.slug} key={p.slug}>
              <a className="proj-shot" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${t(s.visit)}`}>
                <img src={p.image} alt={t(p.alt)} loading={i < 2 ? "eager" : "lazy"} width={1280} height={800} />
              </a>
              <div className="proj-body">
                <div className="ix">{String(i + 1).padStart(2, "0")}</div>
                <span className="tag">{t(p.kind)}</span>
                <h2>{p.name}</h2>
                <p className="proj-sum">{t(p.summary)}</p>
                <p className="desc">{t(p.desc)}</p>
                <span className="proj-label">{t(s.delivered)}</span>
                <ul>
                  {p.bullets.map((b, j) => (
                    <li key={j}>{t(b)}</li>
                  ))}
                </ul>
                <div className="proj-tags">
                  {p.tags.map((tg) => (
                    <span key={tg}>{tg}</span>
                  ))}
                </div>
                <a className="btn ghost sm" href={p.url} target="_blank" rel="noopener noreferrer" data-magnet>
                  <span>{p.domain}</span>
                  <span className="arw">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <span className="kicker" style={{ justifyContent: "center" }}>
            {t(s.cta.kicker)}
          </span>
          <h2 className="display" style={{ marginTop: 24 }}>
            {t(s.cta.heading)}
          </h2>
          <p className="sub">{t(s.cta.sub)}</p>
          <Link href="/contato" className="btn" data-magnet>
            <span>{t(s.cta.button)}</span>
            <span className="arw">↗</span>
          </Link>
        </div>
      </section>

      <Footer variant="full" />
    </>
  );
}
