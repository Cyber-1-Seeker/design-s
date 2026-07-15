import { PINS, TERRITORIES } from "@/lib/mapData";
import type { AppMode } from "../MapChrome";
import styles from "./Views.module.css";

type Props = {
  mode: AppMode;
  onOpen: (id: "sq" | "pr" | "dd" | "db") => void;
};

export function OverviewView({ mode, onOpen }: Props) {
  const isPath = mode === "path";

  return (
    <div className={styles.view}>
      <header className={styles.head}>
        <p className={`${styles.kicker} mono`}>
          {isPath ? "дорожка · старт" : "карта · обзор"}
        </p>
        <h2 className={`${styles.title} display`}>
          {isPath ? "Куда идём?" : "Что открыть?"}
        </h2>
        <p className={styles.lead}>
          {isPath
            ? "Нажми остановку внизу или карточку здесь — путник дойдёт, и справа откроется пространство."
            : "Большие зоны — целые модули. Маленькие точки — задачи и трекеры. Всё видно сразу, без вкладок."}
        </p>
      </header>

      <div className={styles.howRow} aria-label="Подсказка">
        {(isPath
          ? ["Выбери место", "Путник идёт", "Читай справа"]
          : ["Кликни зону", "Или точку", "Смотри панель"]
        ).map((step, i) => (
          <div key={step} className={styles.howStep}>
            <span className="mono">{i + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>

      <div className={styles.overviewGrid}>
        {TERRITORIES.map((t) => {
          const count = PINS.filter((p) => p.territory === t.id).length;
          return (
            <button
              key={t.id}
              type="button"
              className={styles.overviewCard}
              onClick={() => onOpen(t.id)}
              style={{ ["--t-accent" as string]: t.accent }}
            >
              <span className={`${styles.cardK} mono`}>{t.code}</span>
              <strong className="display">{t.title}</strong>
              <span>{t.subtitle}</span>
              <em className="mono">
                {isPath ? "идти сюда →" : `${count} точек · открыть →`}
              </em>
            </button>
          );
        })}
      </div>

      <div className={styles.card}>
        <span className={`${styles.cardK} mono`}>сейчас живо</span>
        <ul className={styles.liveList}>
          {PINS.slice(0, 5).map((p) => (
            <li key={p.id}>
              <strong>{p.title}</strong>
              <span>{p.meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
