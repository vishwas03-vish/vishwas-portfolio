import { useState } from "react";
import RobotViewport from "./components/RobotViewport.jsx";
import Terminal from "./components/Terminal.jsx";
import {
  profile,
  socials,
  caseStudies,
  robotics,
  moreProjects,
  workSteps,
  leadership,
  achievements,
  skills,
  certifications,
  channels,
  about,
  education,
} from "./data.js";

const NAV = [
  ["#work", "Work"],
  ["#robotics", "Robotics"],
  ["#how-i-work", "How I work"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

function SectionHead({ num, title, children }) {
  return (
    <header className="section__head">
      <p className="section__num" aria-hidden="true">
        {num}
      </p>
      <h2>{title}</h2>
      {children && <p className="section__intro">{children}</p>}
    </header>
  );
}

function ExternalLink({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function Media({ media }) {
  if (!media) return null;
  const { video, images = [] } = media;
  if (!video && !images.length) return null;
  return (
    <div className={`media ${images.length > 1 ? "media--grid" : ""}`}>
      {video && (
        <figure className="media__item">
          <video
            className="media__video"
            controls
            preload="none"
            playsInline
            poster={video.poster || undefined}
            width="1920"
            height="1080"
          >
            <source src={video.src} type="video/mp4" />
            {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" />}
          </video>
          {video.caption && <figcaption>{video.caption}</figcaption>}
        </figure>
      )}
      {images.map((img) => (
        <figure className="media__item" key={img.src}>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
          {img.caption && <figcaption>{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="story__row">
      <h4 className="label">{label}</h4>
      <div className="story__content">{children}</div>
    </div>
  );
}

function CaseStudy({ c, index }) {
  const titleId = `${c.id}-title`;
  return (
    <article className={`story ${index === 0 ? "story--lead" : ""}`} id={c.id} aria-labelledby={titleId}>
      <header className="story__head">
        <p className="label label--accent">Case study {String.fromCharCode(65 + index)}</p>
        <h3 id={titleId}>{c.name}</h3>
        {c.tagline && <p className="story__tagline">{c.tagline}</p>}
        {c.meta?.length > 0 && (
          <ul className="meta">
            {c.meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
      </header>

      <Media media={c.media} />

      <div className="story__rows">
        {c.problem && (
          <Row label="Problem">
            <p>{c.problem}</p>
          </Row>
        )}
        {c.people?.length > 0 && (
          <Row label="People">
            <ul className="people">
              {c.people.map((p) => (
                <li key={p.who}>
                  <strong>{p.who}</strong> {p.text}
                </li>
              ))}
            </ul>
          </Row>
        )}
        {c.built?.length > 0 && (
          <Row label="What I built">
            <ul className="list">
              {c.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Row>
        )}
        {c.decisions?.length > 0 && (
          <Row label="Decisions">
            <ul className="list">
              {c.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Row>
        )}
        {(c.status || c.next) && (
          <Row label={c.statusLabel || "Result"}>
            {c.status && <p className="story__status">{c.status}</p>}
            {c.next && (
              <p>
                <span className="muted">Planned next:</span> {c.next}
              </p>
            )}
          </Row>
        )}
        {c.links?.length > 0 && (
          <Row label="Links">
            <ul className="links">
              {c.links.map((l) => (
                <li key={l.url}>
                  <ExternalLink href={l.url}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </Row>
        )}
      </div>
    </article>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button type="button" className="btn" onClick={copy} aria-live="polite">
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}

function Certificate({ c }) {
  return (
    <li className="cert">
      <div>
        <h4>{c.title}</h4>
        <p className="muted">
          {c.issuer}, {c.year}
        </p>
      </div>
      {c.url && <ExternalLink href={c.url}>View certificate</ExternalLink>}
    </li>
  );
}

export default function App() {
  const [headMain, headParen] = profile.headline.split(/ (?=\()/);
  const featuredCerts = certifications.filter((c) => c.featured);
  const otherCerts = certifications.filter((c) => !c.featured);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header__inner wrap">
          <a href="#top" className="brand">
            {profile.name}
          </a>
          <nav aria-label="Sections" className="site-nav">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn btn--small" href={profile.resume} download>
            Resume
          </a>
        </div>
      </header>

      <main id="main">
        {/* 1. Hero */}
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <p className="label">
            {profile.name} · {profile.location}
          </p>
          <h1 id="hero-title" className="hero__title">
            {headMain}
            {headParen && (
              <>
                {" "}
                <span className="hero__paren">{headParen}</span>
              </>
            )}
          </h1>
          <p className="hero__sub">{profile.subline}</p>
          <div className="actions">
            <a className="btn btn--solid" href="#work">
              See my work
            </a>
            <a className="btn" href={profile.resume} download>
              Download resume
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
          {profile.availability && <p className="hero__note">{profile.availability}</p>}
        </section>

        {/* 2. Featured case studies */}
        <section className="section wrap" id="work" aria-labelledby="work-title">
          <SectionHead num="01" title={<span id="work-title">Case studies</span>}>
            Three projects, told as stories: the problem, the people, what I built and where it stands.
          </SectionHead>
          {caseStudies.map((c, i) => (
            <CaseStudy key={c.id} c={c} index={i} />
          ))}
        </section>

        {/* 3. Robotics */}
        <section className="section wrap" id="robotics" aria-labelledby="robotics-title">
          <SectionHead num="02" title={<span id="robotics-title">I also build robots</span>}>
            Much of my time goes into ROS 2: robot descriptions, Gazebo and RViz simulations, and robotics tools that
            run in the browser. Here is a small robot you can drive.
          </SectionHead>

          <RobotViewport />

          <div className="robotics__grid">
            <div>
              <h3 className="h3">V-M.I.T.R.A, under the hood</h3>
              <p className="muted">
                The technical side of <a href="#v-mitra">case study C</a>.
              </p>
              <ul className="list list--cols">
                {robotics.vmitra.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="built-with">
                <span className="label">Built with</span> {robotics.vmitra.stack.join(", ")}
              </p>
            </div>
            <div>
              <h3 className="h3">{robotics.webTerminal.name}</h3>
              <p>{robotics.webTerminal.summary}</p>
              <ul className="list">
                {robotics.webTerminal.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="built-with">
                <span className="label">Built with</span> {robotics.webTerminal.stack}
              </p>
            </div>
          </div>

          <p className="robotics__repos">
            <ExternalLink className="arrow-link" href={robotics.reposUrl}>
              My ROS 2 repositories on GitHub
            </ExternalLink>
          </p>
        </section>

        {/* 4. More projects */}
        <section className="section wrap" id="projects" aria-labelledby="projects-title">
          <SectionHead num="03" title={<span id="projects-title">More projects</span>} />
          <div className="cards">
            {moreProjects.map((p) => (
              <article className="card" key={p.id} aria-labelledby={`${p.id}-title`}>
                <h3 id={`${p.id}-title`} className="h3">
                  {p.name}
                </h3>
                {p.meta && <p className="card__meta">{p.meta}</p>}
                <p>{p.summary}</p>
                {p.stack && (
                  <p className="built-with">
                    <span className="label">Built with</span> {p.stack}
                  </p>
                )}
                {p.link && (
                  <ExternalLink className="arrow-link" href={p.link.url}>
                    {p.link.label}
                  </ExternalLink>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 5. How I work */}
        <section className="section wrap" id="how-i-work" aria-labelledby="how-title">
          <SectionHead num="04" title={<span id="how-title">How I work</span>} />
          <ol className="steps">
            {workSteps.map((s) => (
              <li key={s.step} className="step">
                <h3 className="h3">{s.step}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. Leadership and achievements */}
        <section className="section wrap" id="leadership" aria-labelledby="leadership-title">
          <SectionHead num="05" title={<span id="leadership-title">Leadership and achievements</span>} />
          <h3 className="subhead">Leadership</h3>
          <ul className="entries">
            {leadership.map((l) => (
              <li key={l.title} className="entry">
                <p className="entry__when">{l.year}</p>
                <div>
                  <h4>{l.title}</h4>
                  <p>{l.detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="subhead">Achievements</h3>
          <ul className="entries">
            {achievements.map((a) => (
              <li key={a.title} className="entry">
                <p className="entry__when">{a.place}</p>
                <div>
                  <h4>{a.title}</h4>
                  {a.event && <p className="muted">{a.event}</p>}
                  <p>{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Skills and selected certificates */}
        <section className="section wrap" id="skills" aria-labelledby="skills-title">
          <SectionHead num="06" title={<span id="skills-title">Skills and selected certificates</span>}>
            Only what I've used in the projects above and can explain in detail.
          </SectionHead>
          <dl className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skills__row">
                <dt className="label">{g.group}</dt>
                <dd>{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>

          <h3 className="subhead">Selected certificates</h3>
          <ul className="certs">
            {featuredCerts.map((c) => (
              <Certificate key={c.title} c={c} />
            ))}
          </ul>
          {otherCerts.length > 0 && (
            <details className="more">
              <summary>Show all certificates ({otherCerts.length} more)</summary>
              <ul className="certs">
                {otherCerts.map((c) => (
                  <Certificate key={c.title} c={c} />
                ))}
              </ul>
            </details>
          )}
        </section>

        {/* 8. About and contact */}
        <section className="section wrap" id="about" aria-labelledby="about-title">
          <SectionHead num="07" title={<span id="about-title">About and contact</span>} />
          <div className="about">
            <div className="about__text">
              {about.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {channels.length > 0 && (
                <p>
                  I share what I learn on Instagram:{" "}
                  {channels.map((c, i) => (
                    <span key={c.handle}>
                      {i > 0 && " and "}
                      <ExternalLink href={c.url}>{c.handle}</ExternalLink> ({c.about})
                    </span>
                  ))}
                  .
                </p>
              )}
              <dl className="facts">
                <div>
                  <dt className="label">Languages</dt>
                  <dd>{about.languages.join(", ")}</dd>
                </div>
                <div>
                  <dt className="label">Off the clock</dt>
                  <dd>{about.offTheClock.join(", ")}</dd>
                </div>
              </dl>
            </div>
            <div className="about__edu">
              <h3 className="subhead subhead--flush">Education</h3>
              <ol className="timeline">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="label">{e.years}</p>
                    <p className="timeline__degree">{e.degree}</p>
                    <p>{e.school}</p>
                    {e.score && <p className="muted">{e.score}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="contact" id="contact">
            <h3 className="subhead">Contact</h3>
            <p>The fastest way to reach me is email.</p>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="actions">
              <CopyEmail />
              <a className="btn" href={profile.resume} download>
                Download resume
              </a>
            </div>
            {profile.availability && <p className="contact__availability">{profile.availability}</p>}
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <ExternalLink href={s.url}>
                    <span className="label">{s.label}</span> <span className="socials__handle">{s.handle}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="terminal-block" id="terminal">
            <div>
              <h3 className="subhead subhead--flush">Prefer the command line?</h3>
              <p className="muted">
                Everything on this page is in here too. Start with <code>help</code>, or try{" "}
                <code>sudo hire vishwas</code>.
              </p>
            </div>
            <Terminal />
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React.
        </p>
        <p>The robot in the Robotics section runs a simple go-to-goal controller.</p>
      </footer>
    </>
  );
}
