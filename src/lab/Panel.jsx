import { useEffect, useRef, useState } from "react";
import {
  profile,
  socials,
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
} from "../data.js";

export function Ext({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}

export function CopyEmail({ className = "lbtn" }) {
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
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

function Media({ media }) {
  const video = media?.video;
  const images = media?.images || [];
  if (!video && !images.length) return null;
  return (
    <div className="p-media">
      {video && (
        <figure>
          <video controls preload="none" playsInline poster={video.poster || undefined} width="1920" height="1080">
            <source src={video.src} type="video/mp4" />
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
    <section className="p-part">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Notes({ rows }) {
  if (!rows?.length) return null;
  return (
    <dl className="p-notes">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function CaseStudyBody({ c }) {
  return (
    <>
      <p className="p-dek">{c.tagline}</p>
      <Notes rows={c.notes} />
      {c.links?.length > 0 && (
        <p className="p-links">
          {c.links.map((l) => (
            <Ext key={l.url} href={l.url}>
              {l.label}
            </Ext>
          ))}
        </p>
      )}
      <Media media={c.media} />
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
          <ul>
            {c.built.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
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
    </>
  );
}

function TradingBody() {
  const p = moreProjects.find((x) => x.id === "autonomous-trading-bot");
  const a = achievements.find((x) => x.title.startsWith("MANTHAN"));
  return (
    <>
      <p className="p-dek">{p.meta}</p>
      <Notes rows={[["Team", a?.event], ["Built with", p.stack]].filter(([, v]) => v)} />
      {p.link && (
        <p className="p-links">
          <Ext href={p.link.url}>{p.link.label}</Ext>
        </p>
      )}
      <Part title="What it does">
        <p>{p.summary}</p>
      </Part>
    </>
  );
}

function RoboticsExtra() {
  const w = robotics.webTerminal;
  return (
    <Part title="Also in robotics">
      <p>
        <strong>{w.name}.</strong> {w.summary}
      </p>
      <ul>
        {w.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <p className="p-muted">Built with {w.stack}.</p>
      <p className="p-links">
        <Ext href={robotics.reposUrl}>All my ROS 2 repositories on GitHub</Ext>
      </p>
    </Part>
  );
}

function AboutBody() {
  const featured = certifications.filter((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);
  const others = moreProjects.filter((p) => p.id !== "autonomous-trading-bot");
  return (
    <>
      {about.paragraphs.map((t) => (
        <p key={t} className="p-lede">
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

      <Part title="Experience">
        {experience.map((x) => (
          <div className="p-item" key={x.org}>
            <h4>
              {x.role}, {x.org} <span className="p-muted">· {x.when}</span>
            </h4>
            <ul>
              {x.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </Part>

      <Part title="Contact">
        <p className="p-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        {profile.phone && (
          <p className="p-email">
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          </p>
        )}
        <div className="p-actions">
          <CopyEmail />
          <a className="lbtn" href={profile.resume} download>
            Download resume
          </a>
        </div>
        <p>{profile.availability}</p>
        <p className="p-links">
          {socials.map((s) => (
            <Ext key={s.label} href={s.url}>
              {s.label}
            </Ext>
          ))}
        </p>
      </Part>

      <Part title="How I work">
        <ol className="p-steps">
          {workSteps.map((s) => (
            <li key={s.step}>
              <strong>{s.step}.</strong> {s.text}
            </li>
          ))}
        </ol>
      </Part>

      <Part title="More projects">
        {others.map((p) => (
          <div className="p-item" key={p.id}>
            <h4>
              {p.name} <span className="p-muted">· {p.meta}</span>
            </h4>
            <p>{p.summary}</p>
            <p className="p-muted">Built with {p.stack}.</p>
          </div>
        ))}
      </Part>

      <Part title="Leadership and achievements">
        {leadership.map((l) => (
          <div className="p-item" key={l.title}>
            <h4>
              {l.title} <span className="p-muted">· {l.year}</span>
            </h4>
            <p>{l.detail}</p>
          </div>
        ))}
        {achievements.map((a) => (
          <div className="p-item" key={a.title}>
            <h4>
              {a.title} <span className="p-muted">· {a.place}</span>
            </h4>
            {a.event && <p className="p-muted">{a.event}</p>}
            <p>{a.detail}</p>
          </div>
        ))}
      </Part>

      <Part title="Skills">
        <dl className="p-notes">
          {skills.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Certificates">
        <ul className="p-certs">
          {featured.map((c) => (
            <li key={c.title}>
              <Ext href={c.url}>{c.title}</Ext> <span className="p-muted">· {c.issuer}, {c.year}</span>
            </li>
          ))}
        </ul>
        {rest.length > 0 && (
          <details className="p-more">
            <summary>Show all certificates ({rest.length} more)</summary>
            <ul className="p-certs">
              {rest.map((c) => (
                <li key={c.title}>
                  <Ext href={c.url}>{c.title}</Ext> <span className="p-muted">· {c.issuer}, {c.year}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </Part>

      <Part title="Education">
        {education.map((e) => (
          <p key={e.degree}>
            <strong>{e.degree}</strong>, {e.school} <span className="p-muted">· {e.years} · {e.score}</span>
          </p>
        ))}
      </Part>

      <Part title="Outside work">
        <p>Languages: {about.languages}.</p>
        <p>Off the clock: {about.offTheClock}.</p>
      </Part>
    </>
  );
}

const TITLES = {
  "autonomous-trading-bot": "Autonomous Trading Bot",
  about: "About and contact",
};

export default function Panel({ id, onClose }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  const c = caseStudies.find((x) => x.id === id);
  const title = c?.name || TITLES[id];

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      // Keep keyboard focus inside the panel while it is open.
      if (e.key === "Tab" && boxRef.current) {
        const f = boxRef.current.querySelectorAll("a[href], button, video, summary, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="p-scrim" onClick={onClose}>
      <aside
        ref={boxRef}
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-t"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-bar">
          <button ref={closeRef} type="button" className="p-close" onClick={onClose}>
            Close<span className="sr"> {title}</span>
          </button>
        </div>
        <div className="p-body">
          <h2 id="panel-t">{title}</h2>
          {c && <CaseStudyBody c={c} />}
          {id === "v-mitra" && <RoboticsExtra />}
          {id === "autonomous-trading-bot" && <TradingBody />}
          {id === "about" && <AboutBody />}
        </div>
      </aside>
    </div>
  );
}
