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
    <div className={`analytics-loader${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading Amol Patil's data analytics portfolio">
      <div className="loader-grid" aria-hidden="true" />
      <div className="loader-orb" aria-hidden="true" />
      <div className="loader-content">
        <div className="loader-brand-mark" aria-hidden="true">
          <span className="loader-orbit" />
          <img src={`${import.meta.env.BASE_URL}images/logo2.png`} alt="" loading="eager" decoding="async" />
        </div>
        <div className="loader-chart" aria-hidden="true">
          <svg viewBox="0 0 280 132" role="presentation">
            <defs>
              <linearGradient id="loaderLine" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#3978F6" />
                <stop offset="38%" stopColor="#12B8A6" />
                <stop offset="72%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#F4B740" />
              </linearGradient>
              <linearGradient id="loaderBarBlue" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#2459D3" /><stop offset="100%" stopColor="#6EA0FF" /></linearGradient>
              <linearGradient id="loaderBarCyan" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#078AAB" /><stop offset="100%" stopColor="#55D5E8" /></linearGradient>
              <linearGradient id="loaderBarGreen" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#14845D" /><stop offset="100%" stopColor="#65D6A4" /></linearGradient>
              <linearGradient id="loaderBarOrange" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#C66A22" /><stop offset="100%" stopColor="#FFC16B" /></linearGradient>
              <linearGradient id="loaderBarPurple" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#6841C8" /><stop offset="100%" stopColor="#B49AFF" /></linearGradient>
            </defs>
            <path className="loader-axis" d="M20 12V108H262" />
            <rect className="loader-bar" fill="url(#loaderBarBlue)" style={{ ["--i" as string]: 0 }} x="48" y="82" width="19" height="26" rx="4" />
            <rect className="loader-bar" fill="url(#loaderBarCyan)" style={{ ["--i" as string]: 1 }} x="88" y="65" width="19" height="43" rx="4" />
            <rect className="loader-bar" fill="url(#loaderBarGreen)" style={{ ["--i" as string]: 2 }} x="128" y="48" width="19" height="60" rx="4" />
            <rect className="loader-bar" fill="url(#loaderBarOrange)" style={{ ["--i" as string]: 3 }} x="168" y="31" width="19" height="77" rx="4" />
            <rect className="loader-bar" fill="url(#loaderBarPurple)" style={{ ["--i" as string]: 4 }} x="208" y="17" width="19" height="91" rx="4" />
            <path className="loader-trend" d="M34 88 L78 73 L118 78 L158 48 L198 39 L246 14" />
            <circle className="loader-point" cx="246" cy="14" r="4" />
          </svg>
          <span className="loader-chip loader-chip-one">SQL</span>
          <span className="loader-chip loader-chip-two">AI INSIGHTS</span>
        </div>
        <div className="loader-mini-charts" aria-hidden="true">
          <div className="loader-mini-card loader-mini-line">
            <span className="loader-mini-label">LIVE TRENDS</span>
            <svg viewBox="0 0 100 36"><path className="mini-line-fill" d="M2 29 C15 24 17 26 27 18 S43 23 54 13 S71 17 80 8 S91 10 98 3 L98 36 L2 36Z" /><path className="mini-line" d="M2 29 C15 24 17 26 27 18 S43 23 54 13 S71 17 80 8 S91 10 98 3" /><circle cx="98" cy="3" r="2.5" className="mini-dot" /></svg>
          </div>
          <div className="loader-mini-card loader-mini-donut">
            <span className="loader-mini-label">ANALYTICS</span>
            <svg viewBox="0 0 44 44"><circle className="mini-donut-track" cx="22" cy="22" r="16" /><circle className="mini-donut-value" cx="22" cy="22" r="16" /></svg>
          </div>
          <div className="loader-mini-card loader-mini-columns">
            <span className="loader-mini-label">PERFORMANCE</span>
            <svg viewBox="0 0 100 36"><rect x="5" y="21" width="8" height="13" rx="2" /><rect x="20" y="14" width="8" height="20" rx="2" /><rect x="35" y="18" width="8" height="16" rx="2" /><rect x="50" y="8" width="8" height="26" rx="2" /><rect x="65" y="12" width="8" height="22" rx="2" /><rect x="80" y="3" width="8" height="31" rx="2" /></svg>
          </div>
        </div>
        <p className="loader-overline">DATA • INSIGHTS • IMPACT</p>
        <h1 className="loader-name"><span>AMOL</span> PATIL</h1>
        <p className="loader-role">DATA ANALYST</p>
        <div className="loader-meter">
          <div className="loader-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
          <strong className="loader-percent">{progress}%</strong>
        </div>
        <p className="loader-caption">{statusFor(progress)}<i className="loader-dots" aria-hidden="true"><b>.</b><b>.</b><b>.</b></i></p>
      </div>
    </div>
  );
}

export default function App() {
  return (<><AnalyticsLoader /><Dashboard /></>);
}
