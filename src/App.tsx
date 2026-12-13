import { useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard";

const MIN_VISIBLE_MS = 1600; // loader never flashes away instantly
const MAX_WAIT_MS = 4500; // never block the site longer than this

function statusFor(progress: number) {
  if (progress >= 100) return "Ready";
  if (progress < 28) return "Loading datasets";
  if (progress < 58) return "Running SQL queries";
  if (progress < 88) return "Building dashboards";
  return "Almost ready";
}

function AnalyticsLoader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const startedAt = performance.now();
    let target = 12;
    let loaded = document.readyState === "complete";
    let shown = 0;
    let raf = 0;
    let done = false;
    const timers: number[] = [];

    const bump = (value: number) => {
      target = Math.max(target, value);
    };

    if (document.readyState !== "loading") bump(35);
    else document.addEventListener("DOMContentLoaded", () => bump(35), { once: true });

    document.fonts?.ready.then(() => bump(65)).catch(() => bump(65));

    const onLoad = () => { loaded = true; };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    const finish = () => {
      done = true;
      setProgress(100);
      timers.push(window.setTimeout(() => setLeaving(true), 350));
      timers.push(window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
      }, 1000));
    };

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      if (elapsed > MAX_WAIT_MS) loaded = true;
      const real = loaded ? 100 : Math.min(target, 90);
      const paced = Math.min(real, (elapsed / MIN_VISIBLE_MS) * 100);
      shown += (paced - shown) * 0.1;
      if (paced - shown < 0.4) shown = paced;

      if (paced >= 100 && shown >= 99.5) { finish(); return; }
      setProgress(Math.min(99, Math.round(shown)));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
      window.removeEventListener("load", onLoad);
      if (!done) document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`analytics-loader${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading Amol Patil's portfolio">
      <div className="loader-grid" aria-hidden="true" />
      <div className="loader-glow loader-glow-one" aria-hidden="true" />
      <div className="loader-glow loader-glow-two" aria-hidden="true" />
      <div className="loader-glass-panel">
        <div className="loader-welcome">WELCOME</div>
        <div className="loader-brand-mark">
          <span className="loader-orbit" aria-hidden="true" />
          <img src={`${import.meta.env.BASE_URL}images/logo2.png`} alt="Amol Patil logo" loading="eager" decoding="async" />
        </div>
        <h1 className="loader-name"><span>AMOL</span> PATIL</h1>
        <p className="loader-overline">DATA <i>•</i> AI <i>•</i> TECHNOLOGY</p>
        <div className="loader-meter">
          <div className="loader-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
          <strong className="loader-percent">{progress}%</strong>
        </div>
        <p className="loader-caption">{statusFor(progress)}<i className="loader-dots" aria-hidden="true"><b>.</b><b>.</b><b>.</b></i></p>
      </div>
      <div className="loader-footer" aria-hidden="true">TURNING IDEAS INTO INNOVATION</div>
    </div>
  );
}

export default function App() {
  return (<><AnalyticsLoader /><Dashboard /></>);
}
