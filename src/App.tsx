import { useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard";

function AnalyticsLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 1900);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className="analytics-loader" role="status" aria-label="Loading Amol Patil's data analytics portfolio">
      <div className="loader-grid" aria-hidden="true" />
      <div className="loader-content">\n        <div className="loader-brand-mark" aria-hidden="true"><img src="/images/amol-analytics-logo.svg" alt="" /></div>
        <div className="loader-chart" aria-hidden="true">
          <svg viewBox="0 0 280 132" role="presentation">
            <defs>
              <linearGradient id="loaderLine" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#36b39b" />
                <stop offset="100%" stopColor="#e4c27c" />
              </linearGradient>
            </defs>
            <path className="loader-axis" d="M20 12V108H262" />
            <path className="loader-bars" d="M48 108V82H67V108 M88 108V65H107V108 M128 108V48H147V108 M168 108V31H187V108 M208 108V17H227V108" />
            <path className="loader-trend" d="M34 88 L78 73 L118 78 L158 48 L198 39 L246 14" />
            <circle className="loader-point" cx="246" cy="14" r="4" />
          </svg>
          <span className="loader-chip loader-chip-one">SQL</span>
          <span className="loader-chip loader-chip-two">AI INSIGHTS</span>
        </div>
        <p className="loader-overline">DATA • INSIGHTS • IMPACT</p>
        <h1 className="loader-name"><span>AMOL</span> PATIL</h1>
        <p className="loader-role">DATA ANALYST</p>
        <div className="loader-progress" aria-hidden="true"><span /></div>
        <p className="loader-caption">Preparing your analytics experience</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <AnalyticsLoader />
      <Dashboard />
    </>
  );
}
