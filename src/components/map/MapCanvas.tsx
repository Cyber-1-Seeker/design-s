"use client";

import Image from "next/image";
import {
  TERRITORIES,
  PINS,
  type MapPin,
  type TerritoryId,
} from "@/lib/mapData";
import styles from "./MapCanvas.module.css";

type Props = {
  focus: TerritoryId | null;
  selectedPin: string | null;
  onSelectTerritory: (id: TerritoryId) => void;
  onSelectPin: (pin: MapPin) => void;
  onClearFocus: () => void;
};

const kindLabel: Record<MapPin["kind"], string> = {
  task: "задача",
  skill: "навык",
  tracker: "трекер",
  pomodoro: "таймер",
  dual: "день",
  widget: "виджет",
};

export function MapCanvas({
  focus,
  selectedPin,
  onSelectTerritory,
  onSelectPin,
  onClearFocus,
}: Props) {
  return (
    <div
      className={styles.canvas}
      aria-label="Карта Atlas"
      onClick={() => {
        if (focus) onClearFocus();
      }}
    >
      <div className={styles.ambient} aria-hidden>
        <Image
          src="/images/map-ambient.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.ambientImg}
          priority
        />
        <div className={styles.ambientVeil} />
      </div>
      <div className={styles.grid} aria-hidden />
      <svg
        className={styles.lines}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M27 28 C 40 30, 48 22, 52 25" />
        <path d="M27 70 C 40 58, 48 55, 52 55" />
        <path d="M72 25 C 70 40, 68 48, 72 55" />
        <path d="M45 46 C 48 48, 52 50, 55 52" />
      </svg>

      {!focus ? (
        <div className={styles.coach} onClick={(e) => e.stopPropagation()}>
          <p className={`${styles.coachK} mono`}>как пользоваться</p>
          <ol className={styles.coachList}>
            <li>
              <b>1</b> Нажми большую <em>зону</em> — откроется пространство
            </li>
            <li>
              <b>2</b> Или маленькую <em>точку</em> — увидишь задачу / трекер
            </li>
            <li>
              <b>3</b> Справа — детали. Клик по фону — снова весь обзор
            </li>
          </ol>
        </div>
      ) : null}

      <div className={styles.you} aria-hidden>
        <span className={styles.youCore} />
        <span className={`${styles.youLabel} mono`}>ты здесь</span>
      </div>

      {TERRITORIES.map((t) => {
        const active = focus === t.id;
        const dim = focus !== null && !active;
        const pinCount = PINS.filter((p) => p.territory === t.id).length;
        return (
          <button
            key={t.id}
            type="button"
            className={[
              styles.territory,
              active ? styles.territoryOn : "",
              dim ? styles.territoryDim : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              width: `${t.w}%`,
              height: `${t.h}%`,
              ["--t-accent" as string]: t.accent,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectTerritory(t.id);
            }}
            aria-pressed={active}
            aria-label={`${t.title}. ${t.subtitle}. ${pinCount} точек`}
          >
            <div className={styles.tTop}>
              <span className={`${styles.tCode} mono`}>{t.code}</span>
              <span className={`${styles.tCount} mono`}>{pinCount}</span>
            </div>
            <span className={`${styles.tTitle} display`}>{t.title}</span>
            <span className={styles.tSub}>{t.subtitle}</span>
            <span className={styles.tEnter}>
              {active ? "открыто справа" : "открыть →"}
            </span>
          </button>
        );
      })}

      {PINS.map((pin) => {
        const dim = focus !== null && pin.territory !== focus;
        const on = selectedPin === pin.id;
        return (
          <button
            key={pin.id}
            type="button"
            className={[
              styles.pin,
              on ? styles.pinOn : "",
              dim ? styles.pinDim : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPin(pin);
            }}
            aria-pressed={on}
            aria-label={`${kindLabel[pin.kind]}: ${pin.title}. ${pin.meta}`}
          >
            <span className={`${styles.pinKind} mono`}>
              {kindLabel[pin.kind]}
            </span>
            <span className={styles.pinTitle}>{pin.title}</span>
            <span className={styles.pinMeta}>{pin.meta}</span>
          </button>
        );
      })}

      <div className={`${styles.horizon} ${styles.horizonL}`} aria-hidden>
        <span className="mono">Languages</span>
        <em>скоро</em>
      </div>
      <div className={`${styles.horizon} ${styles.horizonR}`} aria-hidden>
        <span className="mono">Knowledge</span>
        <em>скоро</em>
      </div>
    </div>
  );
}
