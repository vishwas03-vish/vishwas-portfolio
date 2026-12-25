import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import App from "./App.jsx";
import Loader from "./Loader.jsx";

// The 3D lab is its own chunk, so the page never downloads three.js.
const Lab = lazy(() => import("./lab/Lab.jsx"));

function hasWebGL2() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

// Desktop visitors with a mouse start in the lab. Phones, touch screens,
// reduced motion, no WebGL, and links to a section (#track-nes) get the
// page. ?view=page or ?view=lab overrides it.
function initialMode(webgl) {
  const view = new URLSearchParams(window.location.search).get("view");
  if (view === "page" || !webgl) return "page";
  if (view === "lab") return "lab";
  if (window.location.hash.length > 1) return "page";
  const mq = (q) => window.matchMedia(q).matches;
  if (mq("(prefers-reduced-motion: reduce)")) return "page";
  if (!mq("(min-width: 900px)") || !mq("(pointer: fine)")) return "page";
  return "lab";
}

export default function Root() {
  const [webgl] = useState(hasWebGL2);
  const [mode, setMode] = useState(() => initialMode(webgl));
  // Lab start-up: the loader shows until the scene is ready, then fades
  // while the camera flies in.
  const [labReady, setLabReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const onEnter = useCallback(() => setEntered(true), []);
  const onGone = useCallback(() => setLoaderGone(true), []);
  const onReady = useCallback(() => setLabReady(true), []);

  const switchTo = useCallback((m) => {
    const url = new URL(window.location.href);
    url.searchParams.set("view", m);
    url.hash = "";
    window.history.replaceState(null, "", url);
    setLabReady(false);
    setEntered(false);
    setLoaderGone(false);
    setMode(m);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("in-lab", mode === "lab");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "lab" ? "#05070a" : "#ffffff");
  }, [mode]);

  if (mode === "lab") {
    return (
      <>
        <Suspense fallback={null}>
          <Lab entered={entered} onReady={onReady} onExit={() => switchTo("page")} />
        </Suspense>
        {!loaderGone && <Loader ready={labReady} onEnter={onEnter} onGone={onGone} />}
      </>
    );
  }
  return <App onEnterLab={webgl ? () => switchTo("lab") : null} />;
}
