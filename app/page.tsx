"use client";

import { useEffect, useRef, useState } from "react";
import {
  about,
  ageSegments,
  analyticsMetrics,
  contentWorkflow,
  folioSpreads,
  growthProjects,
  highlights,
  navigation,
  profile,
  projectOverview,
  rolloutScenarios,
  ukecCards,
  wuyuGallery,
  wuyuResults,
} from "./portfolio-data";

const floatingChapters = [
  { id: "wuyu-forest", number: "01", title: "Wuyu Forest" },
  { id: "ukec", number: "02", title: "UKEC" },
  { id: "growth", number: "03", title: "Content & Growth" },
  { id: "analytics", number: "04", title: "Marketing Analytics" },
];

function FolioBook() {
  const [openedPages, setOpenedPages] = useState<number[]>([]);
  const finished = openedPages.length === folioSpreads.length;
  const pageBursts = [
    { x: "-31vw", y: "-30vh", z: "260px", rx: "-38deg", ry: "-56deg", rz: "-28deg" },
    { x: "29vw", y: "-25vh", z: "180px", rx: "34deg", ry: "48deg", rz: "31deg" },
    { x: "-27vw", y: "33vh", z: "320px", rx: "42deg", ry: "-37deg", rz: "24deg" },
    { x: "34vw", y: "29vh", z: "220px", rx: "-31deg", ry: "61deg", rz: "-35deg" },
  ];

  const togglePage = (index: number) => {
    setOpenedPages((current) =>
      current.includes(index)
        ? current.filter((page) => page !== index)
        : [...current, index],
    );
  };

  return (
    <div className="folio-wrap">
      <div className="folio-meta">
        <span>Personal archive · click the page</span>
        <span>
          {String(openedPages.length).padStart(2, "0")} /{" "}
          {String(folioSpreads.length).padStart(2, "0")}
        </span>
      </div>

      <div className={`folio-book ${openedPages.length ? "book-open" : ""}`}>
        {folioSpreads.map((spread, index) => {
          const burst = pageBursts[index % pageBursts.length];

          return (
            <button
              className={`folio-sheet ${
                openedPages.includes(index) ? "is-open" : ""
              }`}
              style={
                {
                  "--i": index,
                  "--burst-x": burst.x,
                  "--burst-y": burst.y,
                  "--burst-z": burst.z,
                  "--burst-rx": burst.rx,
                  "--burst-ry": burst.ry,
                  "--burst-rz": burst.rz,
                } as React.CSSProperties
              }
              type="button"
              onClick={() => togglePage(index)}
              aria-label={`Turn personal archive page ${index + 1}`}
              aria-pressed={openedPages.includes(index)}
              key={spread[0].src}
            >
              <span className="folio-face folio-front">
                <img src={spread[0].src} alt={spread[0].alt} />
                <small>
                  <span>{spread[0].place}</span>
                  <span>{spread[0].index}</span>
                </small>
              </span>
              <span className="folio-face folio-back">
                <img src={spread[1].src} alt={spread[1].alt} />
                <small>
                  <span>{spread[1].place}</span>
                  <span>{spread[1].index}</span>
                </small>
              </span>
            </button>
          );
        })}
        <span className="book-edge" aria-hidden="true" />
      </div>

      <div className="folio-controls" aria-live="polite">
        <p>{finished ? "Archive complete" : "A small side note, not the headline."}</p>
        <button
          type="button"
          onClick={() => setOpenedPages([])}
          disabled={!openedPages.length}
        >
          Reset book ↺
        </button>
      </div>

      <a
        className={`scroll-cue ${finished ? "is-visible" : ""}`}
        href="#about"
        aria-hidden={!finished}
        tabIndex={finished ? 0 : -1}
      >
        <span>Continue into the work</span>
        <i aria-hidden="true">↓</i>
      </a>
    </div>
  );
}

function FloatingChapter({
  chapter,
}: {
  chapter: (typeof floatingChapters)[number] | null;
}) {
  return (
    <div
      className={`floating-chapter ${chapter ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <span>{chapter?.number ?? "00"}</span>
      <strong>{chapter?.title ?? ""}</strong>
    </div>
  );
}

function FlipCard({
  card,
  isFlipped,
  onFlip,
}: {
  card: (typeof ukecCards)[number];
  isFlipped: boolean;
  onFlip: () => void;
}) {
  return (
    <button
      className={`insight-card ${isFlipped ? "is-flipped" : ""}`}
      type="button"
      onClick={onFlip}
      aria-pressed={isFlipped}
    >
      <span className="insight-card-inner">
        <span className="insight-face insight-front">
          <small>{card.number} / Audience friction</small>
          <strong>{card.front}</strong>
          <em>Click to reveal the response ↗</em>
        </span>
        <span className="insight-face insight-back">
          <small>{card.number} / Marketing response</small>
          <strong>{card.back}</strong>
          <em>Click to turn back ↙</em>
        </span>
      </span>
    </button>
  );
}

export default function Home() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [activeChapter, setActiveChapter] = useState<
    (typeof floatingChapters)[number] | null
  >(null);
  const heroRef = useRef<HTMLElement>(null);

  const toggleCard = (index: number) => {
    setFlippedCards((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  useEffect(() => {
    let frame = 0;

    const updateChapter = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.5;
      const next =
        floatingChapters.find((chapter) => {
          const element = document.getElementById(chapter.id);
          if (!element) return false;
          const rect = element.getBoundingClientRect();
          return (
            rect.top <= window.innerHeight * -0.08 &&
            rect.bottom >= readingLine
          );
        }) ?? null;

      setActiveChapter((current) =>
        current?.id === next?.id ? current : next,
      );
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateChapter);
    };

    updateChapter();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateExplosion = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / travel));
      const progress = Math.min(
        1,
        Math.max(0, (rawProgress - 0.16) / 0.74),
      );
      const fade = Math.min(1, Math.max(0, (progress - 0.74) / 0.26));

      hero.style.setProperty("--explode", progress.toFixed(4));
      hero.style.setProperty("--explode-fade", fade.toFixed(4));
      hero.classList.toggle("is-exploding", progress > 0.01);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateExplosion);
    };

    updateExplosion();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Hang Su, back to top">
          <strong>HS</strong>
          <span>Portfolio ’26</span>
        </a>
        <nav aria-label="Primary navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href={`mailto:${profile.email}`}>
          Get in touch ↗
        </a>
      </header>
      <FloatingChapter chapter={activeChapter} />

      <section className="hero" id="top" ref={heroRef}>
        <div className="hero-stage">
          <div className="hero-media" aria-hidden="true">
            <img src="/hero/rain-ripples-fingerwritten.png" alt="" />
          </div>
          <div className="hero-background" aria-hidden="true" />
          <div className="hero-type">
            <p>Social media · Content · Analytics</p>
            <h1>
              <span data-text="Hang Su">Hang Su</span>
              <em data-text="Marketing Portfolio">Marketing Portfolio</em>
            </h1>
            <div className="hero-intro">
              <span>China ↔ United Kingdom</span>
              <p>{profile.intro}</p>
            </div>
          </div>
          <div className="hero-book-placement">
            <FolioBook />
          </div>
          <span className="hero-side-note">Selected work · 2023—2026</span>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-shell">
          <div className="about-lead">
            <p className="section-index">02 / About</p>
            <h2>
              Hi 👋,
              <br />
              I’m Hang Su.
            </h2>
          </div>
          <div className="about-body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-details">
            <div>
              <span className="detail-label">Education</span>
              {about.education.map((item) => (
                <article key={item.school}>
                  <span>{item.period}</span>
                  <h3>{item.school}</h3>
                  <p>{item.degree}</p>
                </article>
              ))}
            </div>
            <div>
              <span className="detail-label">Toolkit</span>
              <div className="skill-list">
                {about.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work-index" id="work">
        <div className="section-shell">
          <div className="work-heading">
            <div>
              <p className="section-index">03 / Selected work</p>
              <h2>Work built around real audience moments.</h2>
            </div>
            <p>
              Social commerce, student marketing, community growth and
              experimentation — viewed through content, context and commercial
              outcomes.
            </p>
          </div>

          <div className="waterfall-grid">
            {projectOverview.map((project) => (
              <a
                className={`work-card ${project.size}`}
                href={project.href}
                key={project.number}
              >
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <div className="data-art" aria-hidden="true">
                    {Array.from({ length: 18 }, (_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                )}
                <span className="work-overlay" />
                <div className="work-card-top">
                  <span>{project.number}</span>
                  <span>{project.subtitle}</span>
                </div>
                <div className="work-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span>View project ↘</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="metric-ribbon" aria-label="Selected results">
        {highlights.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="case-study light-section" id="wuyu-forest">
        <div className="section-shell">
          <div className="case-opening">
            <p className="section-index">04 / Case study 01</p>
            <div>
              <span>Wuyu Forest · Beauty & wellness</span>
              <h2>Creating platform-native content for young audiences.</h2>
            </div>
            <p>
              Competition in beauty and wellness content was extremely intense.
              The challenge was to communicate product benefits and promotions
              clearly without making the content feel like stiff, repetitive
              traditional advertising.
            </p>
          </div>

          <div className="case-results">
            {wuyuResults.map((result) => (
              <div key={result.label}>
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>

          <div className="case-principle">
            <span>Content principle</span>
            <p>
              Each piece first addressed a real problem, then introduced the
              product as part of the solution.
            </p>
          </div>

          <div className="campaign-heading">
            <p className="section-index">618 shopping festival</p>
            <div>
              <h3>
                Maintaining a platform-native feel in a high-intensity
                promotional environment.
              </h3>
              <p>
                We used realistic shopping scenarios to make the content feel
                less like traditional advertising. After publishing, we
                monitored comments, engagement and sales.
              </p>
            </div>
          </div>

          <div className="campaign-gallery">
            {wuyuGallery.slice(0, 3).map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <span>{item.number}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="campaign-heading gaokao-heading">
            <p className="section-index">Gaokao campaign</p>
            <div>
              <h3>Turning a cultural moment into an organic content idea.</h3>
              <p>
                The team focused mainly on authentic user-generated posts,
                moving away from paid boosting and returning to organic reach.
                The creative linked a familiar exam result sheet with a
                post-exam self-reward moment.
              </p>
            </div>
          </div>

          <div className="gaokao-grid">
            {wuyuGallery.slice(3).map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <span>{item.number}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
            <blockquote>
              “The strong creative idea and fresh angle attracted attention
              while also converting well.”
            </blockquote>
          </div>

          <div className="workflow">
            <div className="workflow-intro">
              <p className="section-index">Working method</p>
              <h3>From trend insight to sales conversion.</h3>
            </div>
            <ol>
              {contentWorkflow.map((item) => (
                <li key={item.step}>
                  <span>{item.step}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="ukec-section" id="ukec">
        <div className="section-shell">
          <div className="ukec-opening">
            <p className="section-index">05 / Case study 02</p>
            <div>
              <span>UKEC · UK student marketing</span>
              <h2>Turning a short interaction into a useful conversation.</h2>
            </div>
            <p>
              UKEC provides study-abroad and education services. My role
              combined online promotion with local campus marketing in
              Coventry. The challenge was to earn students’ attention,
              understand what they were actually dealing with, and make the
              next conversation more relevant.
            </p>
          </div>

          <div className="ukec-stats">
            <div>
              <strong>15+</strong>
              <span>campaign posts and promotional assets</span>
            </div>
            <div>
              <strong>500+</strong>
              <span>potential students reached online</span>
            </div>
            <div>
              <strong>100+</strong>
              <span>students engaged in person</span>
            </div>
          </div>

          <div className="insight-cards">
            {ukecCards.map((card, index) => (
              <FlipCard
                card={card}
                isFlipped={flippedCards.includes(index)}
                onFlip={() => toggleCard(index)}
                key={card.number}
              />
            ))}
          </div>

          <div className="ukec-media">
            <figure className="ukec-still">
              <img
                src="/portfolio/ukec/offer-content.jpg"
                alt="Student-focused UKEC social content featuring university offers"
              />
              <figcaption>
                <span>Online promotion</span>
                <p>
                  Student stories and offer-led content made the service feel
                  specific and relevant.
                </p>
              </figcaption>
            </figure>
            <figure className="ukec-video">
              <video
                controls
                muted
                playsInline
                preload="metadata"
                aria-label="UKEC student marketing video"
              >
                <source
                  src="/portfolio/ukec/student-content.mp4"
                  type="video/mp4"
                />
                <source
                  src="/portfolio/ukec/student-content.mov"
                  type="video/quicktime"
                />
              </video>
              <figcaption>
                <span>Short-form content</span>
                <p>
                  The featured student and offer materials are shown with
                  permission.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="growth-section light-section" id="growth">
        <div className="section-shell">
          <div className="growth-heading">
            <p className="section-index">06 / Other growth projects</p>
            <h2>Fast formats, distinct audience hooks.</h2>
          </div>
          <div className="growth-list">
            {growthProjects.map((project) => (
              <article key={project.number}>
                <span>{project.number}</span>
                <div>
                  <p>{project.kicker}</p>
                  <h3>{project.title}</h3>
                </div>
                <div>
                  <p>{project.text}</p>
                  <p>{project.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="analytics-section" id="analytics">
        <div className="section-shell">
          <div className="analytics-opening">
            <p className="section-index">07 / Marketing analytics</p>
            <div>
              <span>Independent project · DataCamp educational dataset</span>
              <h2>Email personalisation A/B test.</h2>
              <p>
                Evaluating whether personalised email creative increases
                conversion, identifying who benefits, and translating
                statistical evidence into a rollout decision.
              </p>
            </div>
          </div>

          <div className="decision-panel">
            <span>Executive answer</span>
            <h3>Do not launch personalisation to everyone.</h3>
            <p>
              The raw result is positive, but the treatment works strongly for
              users aged 0–30 and performs materially worse for users over 30.
              A targeted rollout to the younger segment is the clearest
              commercial action.
            </p>
          </div>

          <div className="analytics-metrics">
            {analyticsMetrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="analytics-grid">
            <div className="age-chart">
              <div className="chart-heading">
                <span>Absolute conversion uplift by age</span>
                <div>
                  <i /> Positive
                  <i /> Negative
                </div>
              </div>
              <div className="chart-body">
                {ageSegments.map((segment) => (
                  <div className="chart-row" key={segment.label}>
                    <span>{segment.label}</span>
                    <div className="bar-track">
                      <i
                        className={segment.uplift > 0 ? "positive" : "negative"}
                        style={{ width: `${Math.abs(segment.uplift) * 2.45}%` }}
                      />
                    </div>
                    <strong className={segment.uplift > 0 ? "up" : "down"}>
                      {segment.uplift > 0 ? "+" : ""}
                      {segment.uplift.toFixed(1)}pp
                    </strong>
                  </div>
                ))}
              </div>
              <p>
                The average result hid two opposite audience responses.
                Subgroup findings remain exploratory because sample sizes are
                smaller.
              </p>
            </div>

            <div className="scenario-panel">
              <span>Commercial decision scenario</span>
              <div>
                {rolloutScenarios.map((scenario) => (
                  <article
                    className={scenario.recommended ? "recommended" : ""}
                    key={scenario.label}
                  >
                    <span>{scenario.label}</span>
                    <strong>{scenario.conversion}</strong>
                    <em>{scenario.impact}</em>
                  </article>
                ))}
              </div>
              <p>
                Using the control group’s age distribution, targeted
                personalisation is estimated to add 144 conversions per 1,000
                users.
              </p>
            </div>
          </div>

          <div className="method-line">
            <span>Method</span>
            <p>
              User-level cleaning · allocation checks · two-proportion z-tests
              · 95% confidence intervals · Holm correction · rollout scenario
              modelling
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell">
          <p className="section-index">08 / Contact</p>
          <div className="contact-grid">
            <h2>
              Let’s make
              <br />
              something
              <br />
              worth noticing.
            </h2>
            <div>
              <p>
                Social media, content marketing and marketing roles in the UK.
              </p>
              <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
              <a href={`tel:${profile.phoneLink}`}>{profile.phoneDisplay}</a>
              <span>{profile.location}</span>
            </div>
          </div>
          <footer>
            <span>{profile.name}</span>
            <span>{profile.role}</span>
            <span>© 2026</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
