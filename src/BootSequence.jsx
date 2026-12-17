import { useEffect, useRef, useState } from 'react';
import './BootSequence.css';

const PHASES = [
  'Initializing Flux field',
  'Calibrating project telemetry',
  'Syncing portfolio modules',
  'System online'
];

export default function BootSequence({ reduced = false, onDone }) {
  const [pct, setPct] = useState(12);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  const complete = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone?.();
  };

  const finish = () => {
    if (exiting || doneRef.current) return;
    setPct(100);
    if (reduced) {
      complete();
      return;
    }
    setExiting(true);
    setTimeout(complete, 280);
  };

  useEffect(() => {
    const duration = reduced ? 700 : 1450;
    const start = performance.now();
    let raf = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out cubic progression from 12% to 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(12 + eased * 88));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => {
          if (!reduced) setExiting(true);
          doneTimer = setTimeout(complete, reduced ? 80 : 300);
        }, 160);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [reduced]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exiting, reduced]);

  const online = pct >= 100;
  const phaseLabel =
    pct < 38 ? PHASES[0] : pct < 72 ? PHASES[1] : pct < 98 ? PHASES[2] : PHASES[3];

  return (
    <div
      className="boot boot--sys"
      data-exiting={exiting}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="boot-stage">
        <div className="boot-halo" aria-hidden="true">
          <span className="boot-ring" />
          <span className="boot-ring boot-ring--inner" />
        </div>

        <span className="boot-eyebrow">VYAS SENTHILKUMAR · AI &amp; DATA SCIENCE</span>

        <div className="boot-wordmark">
          <div className="nova">NOVA</div>
        </div>

        <div className="boot-beam" aria-hidden="true">
          <div className="boot-beam__fill" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>

        <div className="boot-statusline" data-online={online}>
          <span className="boot-statusline__dot" aria-hidden="true" />
          <span>{phaseLabel}</span>
          <span className="boot-statusline__pct">{String(pct).padStart(2, '0')}%</span>
        </div>

        <button type="button" className="skipIntro" autoFocus onClick={finish}>
          Skip →
        </button>
      </div>
    </div>
  );
}
