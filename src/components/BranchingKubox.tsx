import React, { useEffect, useRef, useState } from 'react';

/**
 * The kubox mark: the kubot robot head (same icon parts, same cursor-tracking
 * eyes) with a git-style branch graph climbing around it — every branch gets
 * verified. A green dot travels each path (the check running), nodes light up
 * at the tips, and one node blinks red — a failure the drill caught.
 *
 * Coordinates are in the 1024px icon space (converted with k = size/1024,
 * like SailingKubot). The graph lives below and to the right of the head:
 * head occupies x 74–610, y 250–786.
 */
const HEAD = { x: 74, y: 250, w: 536, h: 536 };
const EYE_L = { x: 289, y: 419, w: 72, h: 166 };
const EYE_R = { x: 425, y: 419, w: 72, h: 166 };

const TRUNK = 'M 110 968 C 150 880 230 845 340 832 C 470 817 590 795 700 757 C 815 718 878 655 899 560';
const FORK1 = 'M 340 832 C 400 872 470 893 545 884';
const FORK2 = 'M 700 757 C 762 799 826 821 897 812';
const TOP = 'M 899 560 C 906 505 902 462 906 428';

const NODES = [
  { cx: 545, cy: 884, ok: true, delay: '0s' },
  { cx: 897, cy: 812, ok: false, delay: '0.8s' }, // the failure the drill caught
  { cx: 906, cy: 428, ok: true, delay: '1.6s' },
];

export const BranchingKubox: React.FC<{ size?: number }> = ({ size = 200 }) => {
  const stage = useRef<HTMLDivElement>(null);
  const eyeL = useRef<HTMLImageElement>(null);
  const eyeR = useRef<HTMLImageElement>(null);
  const [reduced, setReduced] = useState(false);
  const k = size / 1024;
  const px = (v: number) => v * k;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true);
      return;
    }
    const max = Math.max(6, size * 0.07);
    const onMove = (e: MouseEvent) => {
      const el = stage.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      let ox = dx * 26;
      let oy = dy * 26;
      const len = Math.hypot(ox, oy);
      if (len > max) {
        ox = (ox / len) * max;
        oy = (oy / len) * max;
      }
      const t = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
      if (eyeL.current) eyeL.current.style.transform = t;
      if (eyeR.current) eyeR.current.style.transform = t;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [size]);

  return (
    <div
      ref={stage}
      className="branching"
      role="img"
      aria-label="kubox mark: the kubot robot verified across branches"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden="true">
        <g fill="none" strokeLinecap="round" strokeWidth="9">
          <path d={TRUNK} stroke="rgba(255,255,255,0.26)" />
          <path d={FORK1} stroke="rgba(255,255,255,0.26)" />
          <path d={FORK2} stroke="rgba(255,255,255,0.26)" />
          <path d={TOP} stroke="rgba(255,255,255,0.26)" />
        </g>
        {NODES.map((n) => (
          <g key={`${n.cx}-${n.cy}`}>
            <circle
              className={`kox-node-ring ${n.ok ? 'ok' : 'bad'}`}
              cx={n.cx}
              cy={n.cy}
              r="16"
            />
            <circle
              className={`kox-node-dot ${n.ok ? 'ok' : 'bad'}`}
              cx={n.cx}
              cy={n.cy}
              r="7"
              style={{ animationDelay: n.delay }}
            />
          </g>
        ))}
        {!reduced && (
          <g>
            {/* circles with a delayed begin would sit at (0,0) until their
                motion starts — keep them invisible until then */}
            <circle r="8" fill="#87d787">
              <animateMotion dur="3.4s" repeatCount="indefinite" path={TRUNK} />
            </circle>
            <circle r="7" fill="#87d787" opacity="0">
              <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path={FORK1} />
              <animate attributeName="opacity" values="1" dur="0.01s" begin="1.1s" fill="freeze" />
            </circle>
            <circle r="7" fill="#87d787" opacity="0">
              <animateMotion dur="2.2s" begin="0.4s" repeatCount="indefinite" path={FORK2} />
              <animate attributeName="opacity" values="1" dur="0.01s" begin="0.4s" fill="freeze" />
            </circle>
            <circle r="7" fill="#87d787" opacity="0">
              <animateMotion dur="1.8s" begin="1.9s" repeatCount="indefinite" path={TOP} />
              <animate attributeName="opacity" values="1" dur="0.01s" begin="1.9s" fill="freeze" />
            </circle>
          </g>
        )}
      </svg>
      <img
        src="./parts/head.png"
        alt=""
        style={{ left: px(HEAD.x), top: px(HEAD.y), width: px(HEAD.w), height: px(HEAD.h) }}
      />
      <img
        ref={eyeL}
        className="kox-eye"
        src="./parts/left-eye.png"
        alt=""
        style={{ left: px(EYE_L.x), top: px(EYE_L.y), width: px(EYE_L.w), height: px(EYE_L.h) }}
      />
      <img
        ref={eyeR}
        className="kox-eye"
        src="./parts/right-eye.png"
        alt=""
        style={{ left: px(EYE_R.x), top: px(EYE_R.y), width: px(EYE_R.w), height: px(EYE_R.h) }}
      />
    </div>
  );
};

/** Small static branch glyph — the kubox badge next to the kubot icon. */
export const KuboxGlyph: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    className="kox-glyph"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    aria-hidden="true"
  >
    <circle cx="3.5" cy="3.5" r="2" />
    <circle cx="3.5" cy="12.5" r="2" />
    <circle cx="12.5" cy="4.5" r="2" />
    <path d="M3.5 5.5v5M5.5 3.5h3a4 4 0 0 1 4 4" fill="none" />
  </svg>
);
