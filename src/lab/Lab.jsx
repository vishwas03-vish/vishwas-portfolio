import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Scene from "./Scene.jsx";
import Panel, { CopyEmail, Ext } from "./Panel.jsx";
import { STOPS } from "./stops.js";
import { profile, socials, experience } from "../data.js";
import "./lab.css";

function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

const BOOT = [
  "$ ros2 launch vishwas lab.launch.py",
  "[INFO] robot_state_publisher: robot description loaded",
  "[INFO] lab: 4 project stations online",
  "[INFO] nav2: path planned through the lab",
];

function Boot({ ready, onEnter, onExit }) {
  const [shown, setShown] = useState(0);
  const btn = useRef(null);
  useEffect(() => {
    if (shown >= BOOT.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 250 : 380);
    return () => clearTimeout(t);
  }, [shown]);
  const done = ready && shown >= BOOT.length;
  useEffect(() => {
    if (done) btn.current?.focus();
  }, [done]);
  return (
    <div className="boot">
      <div className="boot__in">
        <p className="boot__name">{profile.name}</p>
        <pre className="boot__log" aria-hidden="true">
          {BOOT.slice(0, shown).map((l) => (
            <span key={l}>{l}</span>
          ))}
          {done && <span className="ok">[ OK ] lab ready</span>}
        </pre>
        <div className="boot__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(shown + (ready ? 1 : 0)) / (BOOT.length + 1)})` }} />
        </div>
        <div className="boot__actions">
          <button ref={btn} type="button" className="lbtn lbtn--primary" onClick={onEnter} disabled={!done}>
            {done ? "Enter the lab" : "Starting the lab"}
          </button>
          <button type="button" className="lbtn lbtn--ghost" onClick={onExit}>
            Read it as a page instead
          </button>
        </div>
        <p className="boot__hint">A 3D walk through my projects. Best with a mouse or trackpad.</p>
      </div>
    </div>
  );
}

function StopCard({ i, go, open }) {
  const s = STOPS[i];
  const next = STOPS[i + 1];
  if (i === 0) {
    const [main, paren] = profile.headline.split(/ (?=\()/);
    return (
      <>
        <p className="card__kicker">
          {profile.name} · {profile.location}
        </p>
        <h1 className="card__title">
          {main} <span className="nowrap">{paren}</span>
        </h1>
        <p className="card__text">{profile.subline}</p>
        <div className="card__actions">
          <button type="button" className="lbtn lbtn--primary" onClick={() => go(1)}>
            Start the tour
          </button>
          <a className="lbtn" href={profile.resume} download>
            Download resume
          </a>
        </div>
        <p className="card__hint">Scroll, use the arrow keys, or click a station.</p>
      </>
    );
  }
  if (s.id === "about") {
    return (
      <>
        <p className="card__kicker">{s.kicker.filter(Boolean).join(" · ")}</p>
        <h2 className="card__title">{s.title}</h2>
        <p className="card__text">{s.text}</p>
        {experience[0] && (
          <p className="card__now">
            Now: {experience[0].role} at {experience[0].org}
          </p>
        )}
        <p className="card__email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.phone && (
            <>
              <br />
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </>
          )}
        </p>
        <div className="card__actions">
          <CopyEmail />
          <button type="button" className="lbtn lbtn--primary" onClick={open}>
            More about me
          </button>
        </div>
        <p className="card__links">
          {socials.map((x) => (
            <Ext key={x.label} href={x.url}>
              {x.label}
            </Ext>
          ))}
        </p>
      </>
    );
  }
  return (
    <>
      <p className="card__kicker">{s.kicker.filter(Boolean).join(" · ")}</p>
      <h2 className="card__title">{s.title}</h2>
      <p className="card__text">{s.text}</p>
      {s.facts.length > 0 && (
        <dl className="card__facts">
          {s.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="card__actions">
        <button type="button" className="lbtn lbtn--primary" onClick={open}>
          {s.id === "autonomous-trading-bot" ? "Read more" : "Read the case study"}
        </button>
        {next && (
          <button type="button" className="lbtn" onClick={() => go(i + 1)}>
            Next: {next.label}
          </button>
        )}
      </div>
    </>
  );
}

export default function Lab({ onExit }) {
  const [phase, setPhase] = useState("boot");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [panel, setPanel] = useState(null);
  const narrow = useMedia("(max-width: 820px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const entered = phase === "in";
  const last = STOPS.length - 1;

  const go = useCallback((i) => setActive(Math.max(0, Math.min(last, i))), [last]);
  const step = useCallback((d) => setActive((a) => Math.max(0, Math.min(last, a + d))), [last]);
  const openPanel = useCallback(() => {
    const p = STOPS[active].panel;
    if (p) setPanel(p);
  }, [active]);
  const closePanel = useCallback(() => setPanel(null), []);

  useEffect(() => {
    const original = document.title;
    return () => {
      document.title = original;
    };
  }, []);
  useEffect(() => {
    document.title = entered && active > 0 ? `${STOPS[active].label} | ${profile.name}` : `${profile.name} | ${profile.headline}`;
  }, [entered, active]);

  // Keyboard: arrows move between stations, Enter opens the current one.
  useEffect(() => {
    if (!entered || panel) return;
    const onKey = (e) => {
      const tag = e.target.tagName;
      const onControl = tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "SUMMARY";
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) {
        e.preventDefault();
        step(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
      else if (e.key === "Enter" && !onControl) openPanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, panel, step, go, last, openPanel]);

  // Scroll and swipe move one station at a time.
  const stage = useRef(null);
  useEffect(() => {
    const el = stage.current;
    if (!el || !entered) return;
    let acc = 0;
    let lock = 0;
    const onWheel = (e) => {
      e.preventDefault();
      const now = performance.now();
      if (now < lock) return;
      acc += e.deltaY + e.deltaX;
      if (Math.abs(acc) > 40) {
        step(acc > 0 ? 1 : -1);
        acc = 0;
        lock = now + 850;
      }
    };
    let sx = 0;
    let sy = 0;
    const onStart = (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };
    const onEnd = (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      const d = Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
      if (Math.abs(d) > 50) step(d > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [entered, step]);

  const onSelect = useCallback(
    (i) => {
      if (!entered) return;
      if (i === active) setPanel(STOPS[i].panel);
      else setActive(i);
    },
    [entered, active]
  );

  return (
    <div className={`lab${entered ? " is-in" : ""}`}>
      <div className="lab__stage" ref={stage}>
        <Canvas
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          camera={{ fov: narrow ? 55 : 42, near: 0.1, far: 120, position: [0, 9, 26] }}
          aria-hidden="true"
        >
          <Scene
            active={active}
            entered={entered}
            shift={narrow ? 0 : 1}
            onSelect={onSelect}
            onReady={() => setReady(true)}
            instant={reduce}
          />
        </Canvas>
      </div>

      {!entered && <Boot ready={ready} onEnter={() => setPhase("in")} onExit={onExit} />}

      {entered && (
        <>
          <header className="hud-top">
            <button type="button" className="hud-id" onClick={() => go(0)}>
              <strong>{profile.name}</strong>
              <span>Forward Deployed Engineer, new grad 2027</span>
            </button>
            <nav className="hud-links" aria-label="Site">
              <a href={profile.resume} download>
                Resume
              </a>
              <button type="button" onClick={() => go(last)}>
                Contact
              </button>
              <button type="button" onClick={onExit}>
                <span className="long">Read as a page</span>
                <span className="short" aria-hidden="true">Page</span>
              </button>
            </nav>
          </header>

          <main className="hud-main">
            <section className="card" key={active} aria-live="polite">
              <StopCard i={active} go={go} open={openPanel} />
            </section>
          </main>

          <nav className="rail" aria-label="Lab stations">
            <button type="button" className="rail__arrow" onClick={() => step(-1)} disabled={active === 0}>
              <span aria-hidden="true">←</span>
              <span className="sr">Previous station</span>
            </button>
            <ol>
              {STOPS.map((s, i) => (
                <li key={s.id}>
                  <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => go(i)}>
                    <span className="rail__dot" aria-hidden="true" />
                    <span className="rail__label">{s.label}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button type="button" className="rail__arrow" onClick={() => step(1)} disabled={active === last}>
              <span aria-hidden="true">→</span>
              <span className="sr">Next station</span>
            </button>
          </nav>
        </>
      )}

      {panel && <Panel id={panel} onClose={closePanel} />}
    </div>
  );
}
