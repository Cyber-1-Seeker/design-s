"use client";

import { useTheme } from "./ThemeProvider";
import styles from "./Nav.module.css";

export function Nav() {
  const { theme, toggle, label } = useTheme();

  return (
    <header className={styles.wrap}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} aria-label="Atlas — наверх">
          <span className={styles.mark} aria-hidden />
          <span className="display">ATLAS</span>
        </a>

        <nav className={styles.links} aria-label="Разделы">
          <a href="#problem">Зачем</a>
          <a href="#product">Как выглядит</a>
          <a href="#map">Карта</a>
          <a href="#how">Как работает</a>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.toggle}
            onClick={toggle}
            title={label}
            aria-label={
              theme === "night"
                ? "Переключить на день · план"
                : "Переключить на ночь · фокус"
            }
          >
            <span className={styles.toggleTrack}>
              <span className={styles.knob} aria-hidden>
                {theme === "night" ? "☾" : "☼"}
              </span>
            </span>
            <span className={`${styles.toggleLabel} mono`}>{label}</span>
          </button>
          <a href="#join" className={styles.cta}>
            Открыть Atlas
          </a>
        </div>
      </div>
    </header>
  );
}
