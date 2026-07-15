"use client";

import { useTheme } from "./ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import styles from "./Nav.module.css";

const links = [
  { href: "#problem", id: "problem", label: "Зачем" },
  { href: "#product", id: "product", label: "Экраны" },
  { href: "#map", id: "map", label: "Карта" },
  { href: "#gallery", id: "gallery", label: "Образы" },
] as const;

export function Nav() {
  const { theme, toggle, label } = useTheme();
  const active = useActiveSection();
  const { scrolled } = useScrollProgress();

  return (
    <header className={`${styles.wrap} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} aria-label="Atlas — наверх">
          <span className={styles.mark} aria-hidden />
          <span className="display">ATLAS</span>
        </a>

        <nav className={styles.links} aria-label="Разделы">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className={active === l.id ? styles.linkActive : undefined}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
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
          <a href="/app" className={styles.cta}>
            Открыть Atlas
          </a>
        </div>
      </div>
    </header>
  );
}
