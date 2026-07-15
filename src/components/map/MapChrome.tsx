"use client";

import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import type { TerritoryId } from "@/lib/mapData";
import { territoryById } from "@/lib/mapData";
import styles from "./MapChrome.module.css";

export type AppMode = "map" | "path";

type Props = {
  focus: TerritoryId | null;
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onHome: () => void;
};

export function MapChrome({ focus, mode, onModeChange, onHome }: Props) {
  const { theme, toggle, label } = useTheme();
  const t = focus ? territoryById(focus) : null;

  return (
    <header className={styles.chrome}>
      <div className={styles.left}>
        <Link href="/" className={styles.brand} title="На intro">
          <span className={styles.mark} aria-hidden />
          <span className="display">ATLAS</span>
        </Link>
        <span className={styles.sep} aria-hidden />
        <nav className={styles.crumb} aria-label="Место">
          <button type="button" className={styles.crumbBtn} onClick={onHome}>
            {mode === "path" ? "Дорожка" : "Карта"}
          </button>
          <span className={styles.crumbSep}>/</span>
          <span className={styles.crumbNow}>
            {t ? t.title : mode === "path" ? "выбери остановку" : "обзор"}
          </span>
        </nav>
      </div>

      <div className={styles.center}>
        <div className={styles.modeSwitch} role="group" aria-label="Режим Atlas">
          <button
            type="button"
            className={`${styles.modeBtn} ${mode === "map" ? styles.modeOn : ""}`}
            onClick={() => onModeChange("map")}
            aria-pressed={mode === "map"}
          >
            <span className={styles.modeIcon} aria-hidden>
              ▦
            </span>
            <span className={styles.modeText}>
              <strong>Карта</strong>
              <small>зоны и точки</small>
            </span>
          </button>
          <button
            type="button"
            className={`${styles.modeBtn} ${mode === "path" ? styles.modeOn : ""}`}
            onClick={() => onModeChange("path")}
            aria-pressed={mode === "path"}
          >
            <span className={styles.modeIcon} aria-hidden>
              ↝
            </span>
            <span className={styles.modeText}>
              <strong>Дорожка</strong>
              <small>маршрут как в игре</small>
            </span>
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.boardBtn}
          onClick={() => {
            window.dispatchEvent(new CustomEvent("atlas:open-dashboard"));
          }}
        >
          Открыть доску
        </button>
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-label={label}
          title={label}
        >
          <span className={styles.knob}>{theme === "night" ? "☾" : "☼"}</span>
          <span className={`${styles.toggleLabel} mono`}>{label}</span>
        </button>
        <Link href="/" className={styles.ghost}>
          Intro
        </Link>
      </div>
    </header>
  );
}
