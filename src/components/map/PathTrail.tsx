"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import { PATH_D, PATH_STOPS, type PathStop } from "@/lib/pathData";
import type { TerritoryId } from "@/lib/mapData";
import styles from "./PathTrail.module.css";

type Props = {
  pathTarget: TerritoryId | null;
  onPathTargetConsumed: () => void;
  onTravelStart: () => void;
  onArrive: (stop: PathStop) => void;
};

type Pt = { x: number; y: number };

const MAIN_STOPS = PATH_STOPS.filter((s) => s.id !== "home2");

export function PathTrail({
  pathTarget,
  onPathTargetConsumed,
  onTravelStart,
  onArrive,
}: Props) {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const travelerSrc =
    theme === "day" ? "/images/traveler-day.jpg" : "/images/traveler-night.jpg";
  const pathRef = useRef<SVGPathElement | null>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [pos, setPos] = useState<Pt>({ x: 90, y: 300 });
  const [angle, setAngle] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const [traveling, setTraveling] = useState(false);
  const [arrivedFlash, setArrivedFlash] = useState(false);
  const [markers, setMarkers] = useState<{ stop: PathStop; p: Pt; i: number }[]>(
    [],
  );
  const animRef = useRef<{ stop: () => void } | null>(null);

  const pointAt = useCallback((t: number): { p: Pt; a: number } => {
    const el = pathRef.current;
    if (!el) return { p: { x: 90, y: 300 }, a: 0 };
    const len = el.getTotalLength();
    const clamped = Math.max(0, Math.min(0.999, t));
    const d = clamped * len;
    const p = el.getPointAtLength(d);
    const p2 = el.getPointAtLength(Math.min(len, d + 6));
    const a = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI;
    return { p: { x: p.x, y: p.y }, a };
  }, []);

  const applyProgress = useCallback(
    (t: number) => {
      const wrap = ((t % 1) + 1) % 1;
      progressRef.current = wrap;
      setProgress(wrap);
      const { p, a } = pointAt(wrap);
      setPos(p);
      setAngle(a);
    },
    [pointAt],
  );

  useEffect(() => {
    applyProgress(0);
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    setMarkers(
      PATH_STOPS.map((stop, i) => {
        const pt = el.getPointAtLength(stop.t * len);
        return { stop, p: { x: pt.x, y: pt.y }, i };
      }),
    );
  }, [applyProgress]);

  const travelTo = useCallback(
    (stopIndex: number) => {
      const stop = PATH_STOPS[stopIndex];
      if (!stop || traveling) return;

      const from = progressRef.current;
      let to = stop.t;
      if (Math.abs(to - from) > 0.5) {
        if (to > from) to -= 1;
        else to += 1;
      }

      animRef.current?.stop();
      setTraveling(true);
      setArrivedFlash(false);
      setActiveStop(stopIndex);
      onTravelStart();

      const finish = () => {
        applyProgress(stop.t);
        setTraveling(false);
        setArrivedFlash(true);
        onArrive(stop);
        window.setTimeout(() => setArrivedFlash(false), 1600);
      };

      if (reduce) {
        finish();
        return;
      }

      const controls = animate(from, to, {
        duration: Math.min(2.6, 0.85 + Math.abs(to - from) * 2.4),
        ease: [0.42, 0, 0.2, 1],
        onUpdate: (v) => applyProgress(v),
        onComplete: finish,
      });
      animRef.current = controls;
    },
    [traveling, reduce, applyProgress, onArrive, onTravelStart],
  );

  useEffect(() => {
    if (!pathTarget) return;
    const idx = PATH_STOPS.findIndex((s) => s.territory === pathTarget);
    onPathTargetConsumed();
    if (idx >= 0) travelTo(idx);
  }, [pathTarget, onPathTargetConsumed, travelTo]);

  const current = PATH_STOPS[activeStop] ?? PATH_STOPS[0];
  const traveledDash = `${progress} ${1 - progress}`;

  return (
    <div className={styles.wrap}>
      <div className={styles.stage}>
        <div className={styles.glow} aria-hidden />

        {arrivedFlash && !traveling ? (
          <div className={styles.toast} role="status">
            Прибыли: <strong>{current.label}</strong>
            {current.territory ? " · смотри справа" : ""}
          </div>
        ) : null}

        <svg
          className={styles.svg}
          viewBox="0 0 1000 560"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Дорожка Atlas — кольцевой маршрут"
        >
          <defs>
            <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c4a8ff" />
              <stop offset="45%" stopColor="#8ec5ff" />
              <stop offset="100%" stopColor="#f0a0c8" />
            </linearGradient>
            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <ellipse className={styles.land} cx="320" cy="160" rx="120" ry="70" />
          <ellipse className={styles.land} cx="700" cy="380" rx="140" ry="80" />
          <ellipse className={styles.land} cx="780" cy="160" rx="100" ry="60" />

          <path
            d={PATH_D}
            className={styles.roadGlow}
            fill="none"
            stroke="url(#roadGrad)"
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#softGlow)"
          />
          <path
            ref={pathRef}
            d={PATH_D}
            className={styles.road}
            fill="none"
            stroke="url(#roadGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.35}
          />
          {/* traveled segment */}
          <path
            d={PATH_D}
            className={styles.roadTraveled}
            fill="none"
            stroke="url(#roadGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={traveledDash}
          />
          <path
            d={PATH_D}
            className={styles.roadDash}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
            strokeDasharray="8 14"
            strokeLinecap="round"
          />

          {markers.map(({ stop, p, i }) => {
            const on = i === activeStop;
            const mainIdx = MAIN_STOPS.findIndex((s) => s.id === stop.id);
            return (
              <g
                key={stop.id}
                className={`${styles.stop} ${on ? styles.stopOn : ""} ${traveling ? styles.stopBusy : ""}`}
                transform={`translate(${p.x} ${p.y})`}
                onClick={() => travelTo(i)}
                role="button"
                tabIndex={traveling ? -1 : 0}
                aria-label={`Идти к ${stop.label}`}
                aria-current={on ? "true" : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    travelTo(i);
                  }
                }}
              >
                <circle
                  r={on ? 20 : 15}
                  className={styles.stopRing}
                  style={{ stroke: stop.accent }}
                />
                <circle
                  r={9}
                  className={styles.stopCore}
                  style={{ fill: stop.accent }}
                />
                {mainIdx >= 0 ? (
                  <text className={styles.stopNum} textAnchor="middle" dy="4">
                    {mainIdx + 1}
                  </text>
                ) : null}
                <text className={styles.stopLabel} y={-30} textAnchor="middle">
                  {stop.label}
                </text>
              </g>
            );
          })}

          <defs>
            <clipPath id="travelerClip">
              <circle r="20" cx="0" cy="0" />
            </clipPath>
          </defs>
          <g className={styles.hero} transform={`translate(${pos.x} ${pos.y})`}>
            <circle className={styles.heroAura} r="28" />
            <image
              href={travelerSrc}
              x={-22}
              y={-22}
              width={44}
              height={44}
              clipPath="url(#travelerClip)"
              preserveAspectRatio="xMidYMid slice"
            />
            <circle
              r="20"
              fill="none"
              stroke="url(#roadGrad)"
              strokeWidth="2.5"
              className={styles.heroRing}
            />
            <g transform={`rotate(${angle})`}>
              <path d="M 24 0 L 34 -5 L 34 5 Z" className={styles.heroTip} />
            </g>
          </g>
        </svg>

        <div className={styles.statusBar}>
          <div className={styles.statusMeta}>
            <span className={`${styles.statusK} mono`}>
              {traveling ? "в пути" : "ты здесь"}
            </span>
            <strong>{current.label}</strong>
            <span className={styles.statusBlurb}>{current.blurb}</span>
          </div>
          <div className={styles.meter} aria-hidden>
            <i style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <span className={`${styles.meterPct} mono`}>
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      <div className={styles.dock}>
        <div className={styles.dockHead}>
          <p className={styles.dockLead}>
            <strong>Выбери остановку</strong> — путник пройдёт по линии. Не
            финиш, а кольцо быстрых мест.
          </p>
          <div className={styles.quick}>
            <button
              type="button"
              className={styles.navBtn}
              disabled={traveling}
              onClick={() => travelTo((activeStop + 1) % PATH_STOPS.length)}
            >
              Дальше →
            </button>
            <button
              type="button"
              className={styles.navBtnGhost}
              disabled={traveling}
              onClick={() => travelTo(0)}
            >
              К старту
            </button>
          </div>
        </div>

        <div className={styles.stops} role="list">
          {MAIN_STOPS.map((stop, step) => {
            const idx = PATH_STOPS.findIndex((s) => s.id === stop.id);
            const on =
              activeStop === idx ||
              (stop.id === "home" && activeStop === PATH_STOPS.length - 1);
            return (
              <button
                key={stop.id}
                type="button"
                role="listitem"
                className={`${styles.stopBtn} ${on ? styles.stopBtnOn : ""}`}
                style={{ ["--s-accent" as string]: stop.accent }}
                onClick={() => travelTo(idx)}
                disabled={traveling}
              >
                <span className={styles.stepN}>{step + 1}</span>
                <span className={styles.stopBody}>
                  <span className={`${styles.stopCode} mono`}>{stop.code}</span>
                  <span className={styles.stopName}>{stop.label}</span>
                  <span className={styles.stopBlurb}>{stop.blurb}</span>
                </span>
                <span className={styles.goHint}>{on ? "здесь" : "идти"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
