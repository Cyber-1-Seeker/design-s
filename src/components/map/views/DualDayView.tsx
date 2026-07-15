import styles from "./Views.module.css";

const tech = ["Алгоритмы · 45м", "TypeScript · 30м", "Чтение RFC"];
const create = ["Скетч Dual-Day UI", "Собрать референсы", "Короткий дневник"];

export function DualDayView() {
  return (
    <div className={styles.view}>
      <header className={styles.head}>
        <p className={`${styles.kicker} mono`}>Dual-Day</p>
        <h2 className={`${styles.title} display`}>Два ритма дня</h2>
        <p className={styles.lead}>
          Tech и Create не смешиваются. Сегодня — технический день, завтра —
          творческий. Мягко, без давления.
        </p>
      </header>

      <div className={styles.dualSwitch}>
        <button type="button" className={`${styles.dualTab} ${styles.dualTabOn}`}>
          Сегодня · TECH
        </button>
        <button type="button" className={styles.dualTab}>
          Завтра · CREATE
        </button>
      </div>

      <div className={styles.dualGrid}>
        <div className={`${styles.card} ${styles.dualTech}`}>
          <span className={`${styles.cardK} mono`}>TECH</span>
          <ul className={styles.simpleList}>
            {tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button type="button" className={styles.btnGhost}>
            + блок
          </button>
        </div>
        <div className={`${styles.card} ${styles.dualCreate}`}>
          <span className={`${styles.cardK} mono`}>CREATE</span>
          <ul className={styles.simpleList}>
            {create.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.note}>Завтра · день творчества</p>
        </div>
      </div>
    </div>
  );
}
