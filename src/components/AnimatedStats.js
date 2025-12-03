import React, { useEffect, useState } from 'react';
import './AnimatedStats.css';

const stats = [
  { label: 'Professional Guards', value: 1500, suffix: '+', accent: '#00d4ff' },
  { label: 'Corporate Clients', value: 300, suffix: '+', accent: '#6a5cff' },
  { label: 'Cities Covered', value: 40, suffix: '+', accent: '#22c55e' },
  { label: 'Years Experience', value: 12, suffix: '+', accent: '#f59e0b' },
];

function useCountUp(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const startTs = performance.now();
    const tick = (ts) => {
      const progress = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      if (current !== start) {
        start = current;
        setVal(current);
      }
      if (progress < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

export default function AnimatedStats() {
  return (
    <section className="animated-stats" aria-label="Company statistics">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => {
            const value = useCountUp(s.value);
            return (
              <div key={i} className="stat-card" style={{
                borderColor: `${s.accent}55`
              }}>
                <div className="ring" style={{ boxShadow: `0 0 0 8px ${s.accent}22, 0 0 24px ${s.accent}44` }} />
                <div className="value" style={{ color: s.accent }}>{value}{s.suffix}</div>
                <div className="label">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
