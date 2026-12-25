import { useState } from "react";
import RobotViewport from "./components/RobotViewport.jsx";
import Terminal from "./components/Terminal.jsx";
import {
  profile,
  socials,
  heroFeature,
  caseStudies,
  robotics,
  moreProjects,
  experience,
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
  ["#experience", "Experience"],
  ["#robotics", "Robotics"],
  ["#how-i-work", "How I work"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

function Ext({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}

function Media({ media }) {
  const video = media?.video;
  const images = media?.images || [];
  if (!video && !images.length) return null;
  return (
    <div className="wide media">
      {video && (
        <figure>
          <video controls preload="none" playsInline poster={video.poster || undefined} width="1920" height="1080">
            <source src={video.src} type="video/mp4" />
            {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" />}
          </video>
          {video.caption && <figcaption>{video.caption}</figcaption>}
        </figure>
      )}
      {images.map((img) => (
        <figure key={img.src}>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
          {img.caption && <figcaption>{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function Part({ title, children }) {
  return (
    <section className="part">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

function Bullets({ items }) {
  return (
    <ul className="bullets">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function CaseStudy({ c }) {
  return (
    <article className="grid case" id={c.id} aria-labelledby={`${c.id}-t`}>
      <header className="main case__head">
        <h3 id={`${c.id}-t`}>{c.name}</h3>
        {c.tagline && <p className="dek">{c.tagline}</p>}
      </header>

      {c.notes?.length > 0 && (
        <dl className="side notes">
          {c.notes.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {c.links?.map((l) => (
            <div key={l.url}>
              <dt>Link</dt>
              <dd>
                <Ext href={l.url}>{l.label}</Ext>
              </dd>
            </div>
          ))}
        </dl>
      )}

      <Media media={c.media} />

      <div className="main prose">
        {c.problem?.length > 0 && (
          <Part title="Problem">
            {c.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Part>
        )}
        {c.people?.length > 0 && (
          <Part title="People">
            {c.people.map((p) => (
              <p key={p.who}>
                <strong>{p.who}</strong> {p.text}
              </p>
            ))}
          </Part>
        )}
        {c.built?.length > 0 && (
          <Part title="What I built">
            <Bullets items={c.built} />
          </Part>
        )}
        {c.decisions?.length > 0 && (
          <Part title="Decisions">
            {c.decisions.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </Part>
        )}
        {(c.status || c.next) && (
          <Part title={c.statusLabel || "Result"}>
            {c.status && <p>{c.status}</p>}
            {c.next && <p>Next: {c.next}</p>}
          </Part>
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
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

function Row({ side, children, className = "" }) {
  return (
    <div className={`grid row ${className}`}>
      <p className="side">{side}</p>
      <div className="main">{children}</div>
    </div>
  );
}

function Cert({ c }) {
  return (
    <li>
      <span>
        {c.title}
        <span className="muted">
          {" "}
          · {c.issuer}, {c.year}
        </span>
      </span>
      {c.url && <Ext href={c.url}>View</Ext>}
    </li>
  );
}

function SectionTitle({ id, children }) {
  return (
    <div className="grid">
      <h2 className="main" id={id}>
        {children}
      </h2>
    </div>
  );
}

export default function App({ onEnterLab }) {
  const [headMain, headParen] = profile.headline.split(/ (?=\()/);
  const featured = certifications.filter((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="top">
        <div className="wrap top__in">
          <a href="#main" className="brand">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            {onEnterLab && (
              <button type="button" className="lab-switch" onClick={onEnterLab}>
                3D lab
              </button>
            )}
          </nav>
        </div>
      </header>

      <main id="main">
        {/* 1. Hero */}
        <section className="wrap hero" aria-labelledby="hero-t">
          <div className="hero__text">
            <h1 id="hero-t">
              {headMain}
              {headParen && (
                <>
                  {" "}
                  <span className="nowrap">{headParen}</span>
                </>
              )}
            </h1>
            <p className="hero__sub">{profile.subline}</p>
            <div className="actions">
              <a className="btn btn--primary" href="#work">
                See my work
              </a>
              <a className="btn" href={profile.resume} download>
                Download resume
              </a>
              <a className="btn" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
            <p className="hero__note">
              {profile.name}, {profile.location}. {profile.availability}
            </p>
          </div>
          <figure className="hero__pic">
            <a href={heroFeature.href} tabIndex={-1} aria-hidden="true">
              <img src={heroFeature.image} alt={heroFeature.alt} width="1280" height="720" />
            </a>
            <figcaption>
              {heroFeature.caption} <a href={heroFeature.href}>{heroFeature.linkText}</a>
            </figcaption>
          </figure>
        </section>

        {/* 2. Case studies */}
        <section className="wrap sec" id="work" aria-labelledby="work-t">
          <SectionTitle id="work-t">Case studies</SectionTitle>
          {caseStudies.map((c) => (
            <CaseStudy key={c.id} c={c} />
          ))}
        </section>

        {/* Experience */}
        <section className="wrap sec" id="experience" aria-labelledby="experience-t">
          <SectionTitle id="experience-t">Experience</SectionTitle>
          {experience.map((x) => (
            <Row key={x.org} side={x.when}>
              <h3>{x.role}</h3>
              <p className="muted small">{x.org}</p>
              <Bullets items={x.points} />
            </Row>
          ))}
        </section>

        {/* 3. Robotics */}
        <section className="wrap sec" id="robotics" aria-labelledby="robotics-t">
          <SectionTitle id="robotics-t">I also build robots</SectionTitle>
          <div className="grid">
            <p className="main lede">{robotics.intro}</p>
            <div className="wide">
              <RobotViewport />
            </div>
          </div>

          <div className="grid sub">
            <p className="side">
              <a href="#v-mitra">Case study above</a>
            </p>
            <div className="main prose">
              <h3>V-M.I.T.R.A in detail</h3>
              <p>{robotics.vmitra.summary}</p>
              <p className="muted small">Built with {robotics.vmitra.stack}.</p>
            </div>
          </div>

          <div className="grid sub">
            <p className="side">Personal project</p>
            <div className="main prose">
              <h3>{robotics.webTerminal.name}</h3>
              <p>{robotics.webTerminal.summary}</p>
              <Bullets items={robotics.webTerminal.highlights} />
              <p className="muted small">Built with {robotics.webTerminal.stack}.</p>
            </div>
          </div>

          <div className="grid">
            <p className="main more-link">
              <Ext href={robotics.reposUrl}>All my ROS 2 repositories on GitHub</Ext>
            </p>
          </div>
        </section>

        {/* 4. More projects */}
        <section className="wrap sec" id="projects" aria-labelledby="projects-t">
          <SectionTitle id="projects-t">More projects</SectionTitle>
          {moreProjects.map((p) => (
            <Row key={p.id} side={p.meta}>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <p className="muted small">Built with {p.stack}.</p>
              {p.link && (
                <p className="small">
                  <Ext href={p.link.url}>{p.link.label}</Ext>
                </p>
              )}
            </Row>
          ))}
        </section>

        {/* 5. How I work */}
        <section className="wrap sec" id="how-i-work" aria-labelledby="how-t">
          <SectionTitle id="how-t">How I work</SectionTitle>
          <div className="grid">
            <ol className="wide steps">
              {workSteps.map((s) => (
                <li key={s.step}>
                  <h3>{s.step}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Leadership and achievements */}
        <section className="wrap sec" id="leadership" aria-labelledby="lead-t">
          <SectionTitle id="lead-t">Leadership and achievements</SectionTitle>
          {leadership.map((l) => (
            <Row key={l.title} side={l.year}>
              <h3>{l.title}</h3>
              <p>{l.detail}</p>
            </Row>
          ))}
          {achievements.map((a) => (
            <Row key={a.title} side={a.place}>
              <h3>{a.title}</h3>
              {a.event && <p className="muted small">{a.event}</p>}
              <p>{a.detail}</p>
            </Row>
          ))}
        </section>

        {/* 7. Skills and selected certificates */}
        <section className="wrap sec" id="skills" aria-labelledby="skills-t">
          <SectionTitle id="skills-t">Skills and certificates</SectionTitle>
          {skills.map((g) => (
            <Row key={g.group} side={g.group} className="row--tight">
              <p>{g.items.join(", ")}</p>
            </Row>
          ))}
          <Row side="Certificates" className="row--tight">
            <ul className="certs">
              {featured.map((c) => (
                <Cert key={c.title} c={c} />
              ))}
            </ul>
            {rest.length > 0 && (
              <details className="more">
                <summary>Show all certificates ({rest.length} more)</summary>
                <ul className="certs">
                  {rest.map((c) => (
                    <Cert key={c.title} c={c} />
                  ))}
                </ul>
              </details>
            )}
          </Row>
        </section>

        {/* 8. About and contact */}
        <section className="wrap sec" id="about" aria-labelledby="about-t">
          <SectionTitle id="about-t">About</SectionTitle>
          <div className="grid">
            <div className="main prose lede-group">
              {about.paragraphs.map((t) => (
                <p key={t} className="lede">
                  {t}
                </p>
              ))}
              {channels.length === 2 && (
                <p>
                  {about.channelsText.before}
                  <Ext href={channels[0].url}>{channels[0].handle}</Ext>
                  {about.channelsText.middle}
                  <Ext href={channels[1].url}>{channels[1].handle}</Ext>
                  {about.channelsText.after}
                </p>
              )}
            </div>
          </div>
          {education.map((e) => (
            <Row key={e.degree} side={e.years} className="row--tight">
              <p>
                <strong>{e.degree}</strong>, {e.school}
                {e.score && <span className="muted"> · {e.score}</span>}
              </p>
            </Row>
          ))}
          <Row side="Languages" className="row--tight">
            <p>{about.languages}</p>
          </Row>
          <Row side="Off the clock" className="row--tight">
            <p>{about.offTheClock}</p>
          </Row>

          <div className="grid contact" id="contact">
            <div className="main">
              <h2 id="contact-t">Contact</h2>
              <p>Email or call, whichever suits you.</p>
              <p className="email">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
              {profile.phone && (
                <p className="phone">
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                </p>
              )}
              <div className="actions">
                <CopyEmail />
                <a className="btn" href={profile.resume} download>
                  Download resume
                </a>
              </div>
              <p className="avail">{profile.availability}</p>
              <ul className="socials">
                {socials.map((s) => (
                  <li key={s.label}>
                    <Ext href={s.url}>{s.label}</Ext>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid term-wrap" id="terminal">
            <p className="main small muted">
              The same page as a terminal. Type <code>help</code> to start, or <code>sudo hire vishwas</code>.
            </p>
            <div className="wide">
              <Terminal />
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <div className="grid">
          <p className="main small muted">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </>
  );
}
