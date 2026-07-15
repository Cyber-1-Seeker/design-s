import { SKILL_TREE } from "@/lib/mapData";
import styles from "./Views.module.css";

export function SkillQuestView() {
  return (
    <div className={styles.view}>
      <header className={styles.head}>
        <p className={`${styles.kicker} mono`}>SkillQuest</p>
        <h2 className={`${styles.title} display`}>Дерево навыков</h2>
        <p className={styles.lead}>
          Выбирай узел, закрывай чекпоинты, открывай ветки. Прогресс — маршрут,
          а не список галочек.
        </p>
      </header>

      <div className={styles.tree}>
        <svg className={styles.treeLines} viewBox="0 0 100 100" aria-hidden>
          <path d="M50 18 L28 38 M50 18 L72 38 M28 44 L22 68 M28 44 L50 72 M72 44 L50 72 M72 44 L78 68" />
        </svg>
        {SKILL_TREE.map((n) => (
          <div
            key={n.id}
            className={[
              styles.treeNode,
              n.done ? styles.treeDone : "",
              "current" in n && n.current ? styles.treeCurrent : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span className={styles.treeDot} />
            <span>{n.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.stack}>
        <div className={styles.card}>
          <span className={`${styles.cardK} mono`}>сейчас</span>
          <strong>Алгоритмы · чекпоинт 3</strong>
          <p>Решить 2 задачи на деревья. Награда: +40 XP, открыть System design.</p>
          <button type="button" className={styles.btn}>
            Отметить выполненным
          </button>
        </div>
        <div className={styles.row}>
          <div className={styles.stat}>
            <b className="display">400</b>
            <span>XP</span>
          </div>
          <div className={styles.stat}>
            <b className="display">3</b>
            <span>ветка</span>
          </div>
          <div className={styles.stat}>
            <b className="display">2/5</b>
            <span>TS mid</span>
          </div>
        </div>
      </div>
    </div>
  );
}
