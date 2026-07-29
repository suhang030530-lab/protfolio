import {
  about,
  ageSegments,
  analyticsMetrics,
  contentWorkflow,
  highlights,
  navigation,
  profile,
  projectOverview,
  rolloutScenarios,
  wuyuGallery,
  wuyuResults,
} from "./portfolio-data";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Hang Su, back to top">
          <span>HS</span>
          <strong>Hang Su</strong>
        </a>
        <nav aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="mailto:suhang0530@gmail.com">
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Social media · Content · Marketing analytics</p>
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions" aria-label="Portfolio shortcuts">
            <a className="button button-dark" href="#about">
              About me
            </a>
            <a className="button button-light" href="#experience">
              Project experience
            </a>
            <a className="button button-text" href="#analytics">
              Data & analytics <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="coffee-scene" aria-label="Coffee chat introduction">
          <div className="menu-card">
            <p>Today’s special</p>
            <h2>Audience insight</h2>
            <div className="menu-rule" />
            <dl>
              <div>
                <dt>Served with</dt>
                <dd>Creative execution</dd>
              </div>
              <div>
                <dt>Finished with</dt>
                <dd>Commercial impact</dd>
              </div>
            </dl>
            <span className="hand-note">made by Hang ↗</span>
          </div>
          <div className="saucer" aria-hidden="true">
            <div className="coffee-cup">
              <div className="coffee" />
              <span className="cup-handle" />
            </div>
          </div>
          <p className="table-note">A portfolio best explored with a coffee.</p>
        </div>
      </section>

      <section className="metric-strip" aria-label="Selected results">
        {highlights.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section-shell split-section" id="about">
        <div className="section-heading sticky-heading">
          <p className="eyebrow">{about.kicker}</p>
          <h2>{about.title}</h2>
          <a className="text-link" href="/hang-su-resume.pdf" download>
            Download résumé <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="about-content">
          <div className="about-copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-meta">
            <div>
              <p className="meta-label">Education</p>
              {about.education.map((item) => (
                <article className="education-item" key={item.school}>
                  <span>{item.period}</span>
                  <h3>{item.school}</h3>
                  <p>{item.degree}</p>
                </article>
              ))}
            </div>
            <div>
              <p className="meta-label">Toolkit</p>
              <div className="chips">
                {about.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell project-index" id="experience">
        <div className="section-heading horizontal-heading">
          <div>
            <p className="eyebrow">Selected experience</p>
            <h2>Work built around real audience moments.</h2>
          </div>
          <p>
            From content planning to campaign delivery, each project connects
            platform behaviour with a clear growth objective.
          </p>
        </div>
        <div className="project-cards">
          {projectOverview.map((project) => (
            <a
              className={`project-card ${project.tone}`}
              href={project.href}
              key={project.number}
            >
              <span className="project-number">{project.number}</span>
              <div>
                <p>{project.subtitle}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </div>
              <strong aria-hidden="true">↘</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="case-study section-shell" id="wuyu-forest">
        <div className="case-intro">
          <div>
            <p className="eyebrow">01 · Wuyu Forest</p>
            <h2>Making commercial content feel native to the feed.</h2>
          </div>
          <div className="case-summary">
            <p>
              In a crowded beauty and wellness market, generic product claims
              were easy to ignore. I helped shape content around recognisable
              audience situations, then introduced the product as a natural
              part of the story.
            </p>
            <div className="case-tags">
              <span>RED / Xiaohongshu</span>
              <span>Douyin</span>
              <span>KOC / KOL</span>
              <span>Social commerce</span>
            </div>
          </div>
        </div>

        <div className="case-results">
          {wuyuResults.map((result) => (
            <div key={result.label}>
              <strong>{result.value}</strong>
              <span>{result.label}</span>
            </div>
          ))}
        </div>

        <div className="campaign-block">
          <div className="campaign-copy">
            <p className="eyebrow">618 shopping festival</p>
            <h3>Everyday scenarios over traditional advertising.</h3>
            <p>
              We used shopping moments that already felt familiar on RED:
              pharmacy browsing, a celebratory beauty haul, and credible
              real-life product placement. This helped campaign information
              retain an authentic, useful tone.
            </p>
            <p className="result-note">
              <strong>Result:</strong> 10+ organic viral posts, including 3
              posts above 10K likes.
            </p>
          </div>
          <div className="image-pair">
            {wuyuGallery.slice(0, 2).map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} />
                <figcaption>
                  <strong>{image.label}</strong>
                  <span>{image.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="campaign-block reverse">
          <div className="campaign-copy">
            <p className="eyebrow">Gaokao campaign</p>
            <h3>Turning a cultural moment into an organic content idea.</h3>
            <p>
              Around China’s national university entrance exam, the team moved
              away from paid boosting and focused on user-style posts. Exam
              result sheets and post-exam self-reward made the creative
              instantly recognisable to young audiences.
            </p>
            <p className="result-note">
              <strong>Result:</strong> A standout shown post earned 7,959 likes
              and 825 saves, while campaign content also drove strong sales
              conversion.
            </p>
          </div>
          <div className="image-pair">
            {wuyuGallery.slice(2).map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} />
                <figcaption>
                  <strong>{image.label}</strong>
                  <span>{image.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="workflow">
          <div className="workflow-heading">
            <p className="eyebrow">Content workflow</p>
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
      </section>

      <section className="ukec-section section-shell" id="ukec">
        <div className="ukec-panel">
          <div>
            <p className="eyebrow">02 · UKEC</p>
            <h2>Turning offline conversations into audience insight.</h2>
            <p>
              My work combined student-focused social content with in-person
              promotion in Coventry. Face-to-face conversations revealed
              recurring questions about applications, visas, accommodation,
              and student life — creating better inputs for future content.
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
        </div>
        <div className="ukec-steps">
          <article>
            <span>01</span>
            <h3>Create a reason to stop</h3>
            <p>
              Useful student essentials and low-pressure activities opened the
              conversation.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Listen for the real need</h3>
            <p>
              Questions and circumstances shaped a more relevant service
              introduction.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Feed insight back into content</h3>
            <p>
              Recurring concerns became specific topics for future social
              planning.
            </p>
          </article>
        </div>
      </section>

      <section className="growth-section section-shell" id="growth-projects">
        <div className="section-heading horizontal-heading">
          <div>
            <p className="eyebrow">03 · Other growth projects</p>
            <h2>Fast formats, clear audience hooks.</h2>
          </div>
        </div>
        <div className="growth-grid">
          <article className="growth-card large">
            <span>Short-form video & livestreaming</span>
            <h3>80+ videos. One livestream. 3,000+ viewers.</h3>
            <p>
              I planned and produced short-form content, then designed
              livestream segments for a chrysanthemum tea brand — from a
              three-minute wellbeing check to giveaways and karaoke for an
              older-skewing audience.
            </p>
            <div className="mini-metrics">
              <strong>5 viral posts</strong>
              <span>30K+ combined views</span>
            </div>
          </article>
          <article className="growth-card accent">
            <span>Vintage fashion content</span>
            <h3>2,000+ followers in one month.</h3>
            <p>
              Social content and community engagement for a vintage clothing
              store sharpened my understanding of visual identity, young
              consumers, and niche communities.
            </p>
          </article>
        </div>
      </section>

      <section className="analytics-section" id="analytics">
        <div className="section-shell">
          <div className="analytics-hero">
            <div>
              <p className="eyebrow">Independent marketing analytics project</p>
              <h2>Email personalisation A/B test.</h2>
              <p>
                A DataCamp educational dataset became a practical rollout
                question: does personalised creative work, for whom, and what
                should the marketing team do next?
              </p>
            </div>
            <div className="decision-card">
              <span>Executive answer</span>
              <strong>Do not launch personalisation to everyone.</strong>
              <p>
                The treatment performed strongly for users aged 0–30 and worse
                for users over 30. The clearest action is a controlled,
                targeted rollout.
              </p>
            </div>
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
                <div>
                  <p className="eyebrow">Segment effect</p>
                  <h3>The average hid two opposite stories.</h3>
                </div>
                <div className="chart-key">
                  <span>
                    <i className="positive" /> Positive
                  </span>
                  <span>
                    <i className="negative" /> Negative
                  </span>
                </div>
              </div>
              <div className="chart-body">
                {ageSegments.map((row) => (
                  <div className="chart-row" key={row.label}>
                    <span>{row.label}</span>
                    <div className="bar-track">
                      <div
                        className={`bar ${row.uplift >= 0 ? "positive" : "negative"}`}
                        style={{ width: `${Math.abs(row.uplift) * 2.2}%` }}
                      />
                    </div>
                    <strong className={row.uplift >= 0 ? "up" : "down"}>
                      {row.uplift >= 0 ? "+" : ""}
                      {row.uplift.toFixed(1)}pp
                    </strong>
                  </div>
                ))}
              </div>
              <p className="chart-note">
                Absolute uplift in conversion rate by age segment. Subgroup
                findings are exploratory because sample sizes are smaller.
              </p>
            </div>

            <div className="rollout-panel">
              <p className="eyebrow">Commercial scenario</p>
              <h3>What happens per 1,000 users?</h3>
              <div className="scenario-list">
                {rolloutScenarios.map((scenario) => (
                  <div
                    className={scenario.recommended ? "recommended" : ""}
                    key={scenario.label}
                  >
                    <span>{scenario.label}</span>
                    <strong>{scenario.conversion}</strong>
                    <em>{scenario.impact}</em>
                  </div>
                ))}
              </div>
              <p>
                Using the control group’s age mix, targeted personalisation is
                estimated to add 144 conversions per 1,000 users.
              </p>
            </div>
          </div>

          <div className="method-note">
            <span>Method</span>
            <p>
              User-level cleaning · allocation and balance checks ·
              two-proportion z-tests · 95% confidence intervals · Holm
              correction · rollout scenario modelling
            </p>
            <small>
              Independent analysis based on an educational dataset, not a
              client campaign.
            </small>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-card">
          <p className="eyebrow">Thanks for joining me for coffee</p>
          <h2>Let’s make content people want to spend time with.</h2>
          <p>
            If you’re looking for a marketer who can connect audience insight,
            creative execution, and commercial goals, I’d love to continue the
            conversation.
          </p>
          <div className="contact-actions">
            <a className="button button-cream" href={`mailto:${profile.email}`}>
              {profile.email} <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline" href={`tel:${profile.phoneLink}`}>
              {profile.phoneDisplay}
            </a>
          </div>
        </div>
        <footer>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
          <div>
            <span>{profile.location}</span>
            <span>© 2026 Hang Su</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
