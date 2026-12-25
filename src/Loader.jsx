import { useEffect, useRef, useState } from "react";
import { profile } from "./data.js";
import "./loader.css";

// A LiDAR-style scan while the lab loads. The sweep goes round, points
// light up as it passes them, and the counter runs to 100. Once the 3D
// scene is ready the loader fades out and the camera flies into the lab.

const SWEEP_SECONDS = 1.6;

// Detected points: [angle in degrees clockwise from the top, distance 0–1].
const POINTS = [
  [18, 0.82], [34, 0.55], [52, 0.9], [71, 0.36], [88, 0.72], [104, 0.6],
  [121, 0.88], [139, 0.44], [158, 0.78], [176, 0.3], [193, 0.67], [212, 0.9],
  [229, 0.5], [247, 0.8], [266, 0.62], [284, 0.38], [301, 0.86], [318, 0.58],
  [336, 0.74], [352, 0.46],
];

const STEPS = [
  [0, "Mapping the lab"],
  [30, "Placing the project stations"],
  [62, "Planning a path"],
  [90, "Calibrating"],
  [100, "Ready"],
];

export default function Loader({ ready, onEnter, onGone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const shown = useRef(0);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  // The counter eases towards 92% on its own and only finishes once the
  // scene has drawn its first frames, so it never claims more than is true.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const minMs = reduce ? 300 : 1900;
    let raf;
    let done = false;
    const tick = (now) => {
      const elapsed = Math.max(0, now - start);
      const cap = readyRef.current && elapsed > minMs ? 100 : 92;
      const target = Math.min(cap, (elapsed / minMs) * 100);
      shown.current += (target - shown.current) * 0.12;
      if (cap === 100 && target >= 100 && shown.current > 99.5) shown.current = 100;
      setPct(Math.max(0, Math.min(100, Math.floor(shown.current))));
      if (shown.current >= 100 && !done) {
        done = true;
        setTimeout(() => {
          setLeaving(true);
          onEnter();
          setTimeout(onGone, reduce ? 50 : 900);
        }, reduce ? 0 : 280);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onEnter, onGone]);

  const status = ([...STEPS].reverse().find(([at]) => pct >= at) || STEPS[0])[1];

  return (
    <div className={`ld${leaving ? " is-leaving" : ""}`} aria-busy={!leaving}>
      <div className="ld__in">
        <div className="ld__scope" aria-hidden="true" style={{ "--sweep": `${SWEEP_SECONDS}s` }}>
          <span className="ld__ring ld__ring--1" />
          <span className="ld__ring ld__ring--2" />
          <span className="ld__cross" />
          <span className="ld__sweep" />
          {POINTS.map(([a, r]) => {
            const rad = (a * Math.PI) / 180;
            return (
              <i
                key={a}
                className="ld__pt"
                style={{
                  left: `${50 + Math.sin(rad) * r * 46}%`,
                  top: `${50 - Math.cos(rad) * r * 46}%`,
                  animationDelay: `${(a / 360) * SWEEP_SECONDS}s`,
                }}
              />
            );
          })}
          <span className="ld__core" />
        </div>

        <p className="ld__name">{profile.name}</p>
        <p className="ld__status" role="status">
          <span>{status}</span>
          <span className="ld__pct">{pct}%</span>
        </p>
      </div>
      <div className="ld__bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
    </div>
  );
}
