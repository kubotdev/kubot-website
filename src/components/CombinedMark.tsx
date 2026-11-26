import React, { useEffect, useRef, useState } from 'react';

/**
 * The hub mark: one single icon mixing both products — the kubot robot at
 * the helm (same icon parts, cursor-tracking eyes, steering wheel) with a
 * git-style branch graph growing beneath it: kubot drives, kubox verifies.
 *
 * Artwork lives in a 1024 x 1240 space (the branch band needs the extra
 * height below the robot), converted up front with k = size/1024 like the
 * other marks so vectors rasterize at exactly the shown size.
 */
const HEAD = { x: 74, y: 250, w: 536, h: 536 };
const EYE_L = { x: 289, y: 419, w: 72, h: 166 };
const EYE_R = { x: 425, y: 419, w: 72, h: 166 };
const HELM = { x: 352, y: 192, w: 657, h: 642 };
// hub fractions within the helm box, from the vector bbox center
const HUB_FX = 82.08 / 165;
const HUB_FY = 80.18 / 161;
// grip positions, local to the helm box so they orbit with the wheel
const HAND1 = { x: 393, y: 95, w: 108, h: 124 };
const HAND2 = { x: 125, y: 431, w: 108, h: 124 };

const VB_W = 1024;
const VB_H = 1240;

// branch graph routed through the free band below head (y<=786) and helm
// (wheel bottom ~y841): trunk sweeps left->right along the bottom, then
// climbs the right edge past the wheel
const TRUNK =
  'M 95 1155 C 175 1115 295 1088 445 1068 C 595 1048 725 1018 828 972 C 905 938 955 878 968 775';
const FORK1 = 'M 445 1068 C 515 1112 605 1138 698 1132';
const FORK2 = 'M 828 972 C 878 1010 930 1042 975 1052';

const NODES = [
  { cx: 698, cy: 1132, ok: true, delay: '0s' },
  { cx: 975, cy: 1052, ok: false, delay: '0.8s' }, // the failure the drill caught
  { cx: 968, cy: 775, ok: true, delay: '1.6s' },
];

export const CombinedMark: React.FC<{ size?: number }> = ({ size = 330 }) => {
  const stage = useRef<HTMLDivElement>(null);
  const eyeL = useRef<HTMLImageElement>(null);
  const eyeR = useRef<HTMLImageElement>(null);
  const [reduced, setReduced] = useState(false);
  const k = size / VB_W;
  const px = (v: number) => v * k;
  const w = size;
  const h = Math.round(VB_H * k);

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
      className="combined"
      role="img"
      aria-label="kubotdev mark: the kubot robot steering the helm, with kubox's verifying branches growing beneath it"
      style={{ width: w, height: h }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
        <g fill="none" strokeLinecap="round" strokeWidth="9">
          <path d={TRUNK} stroke="rgba(255,255,255,0.26)" />
          <path d={FORK1} stroke="rgba(255,255,255,0.26)" />
          <path d={FORK2} stroke="rgba(255,255,255,0.26)" />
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
          </g>
        )}
      </svg>
      <div className="sailing-inner" style={{ width: w, height: h }}>
        <img
          src="./parts/head.png"
          alt=""
          style={{ left: px(HEAD.x), top: px(HEAD.y), width: px(HEAD.w), height: px(HEAD.h) }}
        />
        <img
          ref={eyeL}
          className="sailing-eye"
          src="./parts/left-eye.png"
          alt=""
          style={{ left: px(EYE_L.x), top: px(EYE_L.y), width: px(EYE_L.w), height: px(EYE_L.h) }}
        />
        <img
          ref={eyeR}
          className="sailing-eye"
          src="./parts/right-eye.png"
          alt=""
          style={{ left: px(EYE_R.x), top: px(EYE_R.y), width: px(EYE_R.w), height: px(EYE_R.h) }}
        />
        <div
          className="sailing-helm"
          style={{
            left: px(HELM.x),
            top: px(HELM.y),
            width: px(HELM.w),
            height: px(HELM.h),
            transformOrigin: `${HUB_FX * 100}% ${HUB_FY * 100}%`,
          }}
        >
          <img
            src="./parts/helm.svg"
            alt=""
            style={{ left: 0, top: 0, width: '100%', height: '100%' }}
            onError={(e) => {
              const el = e.currentTarget;
              if (!el.dataset.fbk) {
                el.dataset.fbk = '1';
                el.src = './parts/helm.png';
              }
            }}
          />
          <img
            src="./parts/hand1.png"
            alt=""
            style={{ left: px(HAND1.x), top: px(HAND1.y), width: px(HAND1.w), height: px(HAND1.h) }}
          />
          <img
            src="./parts/hand2.png"
            alt=""
            style={{ left: px(HAND2.x), top: px(HAND2.y), width: px(HAND2.w), height: px(HAND2.h) }}
          />
        </div>
      </div>
    </div>
  );
};
