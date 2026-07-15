"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import styles from "./MobileDock.module.css";

export function MobileDock() {
  const { scrolled, progress } = useScrollProgress();
  const nearEnd = progress > 0.88;

  if (!scrolled || nearEnd) return null;

  return (
    <div className={styles.dock}>
      <a href="#product" className={styles.secondary}>
        Экраны
      </a>
      <a href="/app" className={styles.primary}>
        Открыть Atlas
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}
