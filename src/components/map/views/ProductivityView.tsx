import { LIFE_WHEEL, WEEK_TASKS, TRACKER_POINTS } from "@/lib/mapData";
import styles from "./Views.module.css";

export function ProductivityView() {
  const max = Math.max(...TRACKER_POINTS);

  return (
    <div className={styles.view}>
      <header className={styles.head}>
        <p className={`${styles.kicker} mono`}>Productivity</p>
        <h2 className={`${styles.title} display`}>План и круг жизни</h2>
        <p className={styles.lead}>
          12 недель, направления 0–10, трекеры и помодоро — в одном спокойном
          контуре.
        </p>
      </header>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <span className={`${styles.cardK} mono`}>круг жизни</span>
          <ul className={styles.wheelList}>
            {LIFE_WHEEL.map((w) => (
              <li key={w.name}>
                <span>{w.name}</span>
                <div className={styles.bar}>
                  <i style={{ width: `${w.score * 10}%` }} />
                </div>
                <b className="mono">{w.score}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          <span className={`${styles.cardK} mono`}>неделя 4 / 12</span>
          <ul className={styles.taskList}>
            {WEEK_TASKS.map((t) => (
              <li key={t.title} className={t.done ? styles.taskDone : undefined}>
                <span className={styles.check} aria-hidden>
                  {t.done ? "✓" : ""}
                </span>
                <div>
                  <strong>{t.title}</strong>
                  <em>{t.territory}</em>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <span className={`${styles.cardK} mono`}>трекер · wpm</span>
          <div className={styles.spark} aria-hidden>
            {TRACKER_POINTS.map((p, i) => (
              <i key={i} style={{ height: `${(p / max) * 100}%` }} />
            ))}
          </div>
          <p className={styles.note}>Рост +12 за 7 точек · откатов нет</p>
        </div>
        <div className={`${styles.card} ${styles.pomodoro}`}>
          <span className={`${styles.cardK} mono`}>помодоро</span>
          <b className={`${styles.timer} display`}>24:12</b>
          <div className={styles.pomActions}>
            <button type="button" className={styles.btn}>
              Пауза
            </button>
            <button type="button" className={styles.btnGhost}>
              Сброс
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
