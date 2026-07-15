"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./ProductProof.module.css";

const scenes = [
  {
    id: "sq",
    name: "SkillQuest",
    caption: "Дерево навыков и чекпоинтов",
    kind: "tree" as const,
  },
  {
    id: "pr",
    name: "Productivity",
    caption: "Круг жизни 0–10 и план на 12 недель",
    kind: "wheel" as const,
  },
  {
    id: "dd",
    name: "Dual-Day",
    caption: "Технический и креативный ритм",
    kind: "dual" as const,
  },
  {
    id: "db",
    name: "Dashboard",
    caption: "Доска с живыми виджетами",
    kind: "board" as const,
  },
];

function Preview({ kind }: { kind: (typeof scenes)[number]["kind"] }) {
  if (kind === "tree") {
    return (
      <div className={`${styles.preview} ${styles.tree}`} aria-hidden>
        <span className={styles.node} style={{ left: "50%", top: "12%" }} />
        <span className={styles.node} style={{ left: "28%", top: "48%" }} />
        <span className={`${styles.node} ${styles.nodeOn}`} style={{ left: "72%", top: "48%" }} />
        <span className={styles.node} style={{ left: "18%", top: "78%" }} />
        <span className={styles.node} style={{ left: "50%", top: "78%" }} />
        <span className={styles.node} style={{ left: "82%", top: "78%" }} />
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M50 18 L28 48 M50 18 L72 48 M28 54 L18 78 M28 54 L50 78 M72 54 L50 78 M72 54 L82 78" />
        </svg>
      </div>
    );
  }

  if (kind === "wheel") {
    return (
      <div className={`${styles.preview} ${styles.wheel}`} aria-hidden>
        <div className={styles.ring}>
          <i data-i="0" />
          <i data-i="1" />
          <i data-i="2" />
          <i data-i="3" />
          <i data-i="4" />
          <i data-i="5" />
          <div className={styles.ringCore}>
            <b>7.2</b>
            <small>среднее</small>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "dual") {
    return (
      <div className={`${styles.preview} ${styles.dual}`} aria-hidden>
        <div className={styles.half}>
          <span className="mono">TECH</span>
          <ul>
            <li>Алгоритмы</li>
            <li>TypeScript</li>
          </ul>
        </div>
        <div className={`${styles.half} ${styles.halfCreat}`}>
          <span className="mono">CREATE</span>
          <ul>
            <li>Скетч UI</li>
            <li>Референсы</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.preview} ${styles.board}`} aria-hidden>
      <div className={styles.w1}>
        <span className="mono">task</span>
        <p>Закрыть узел SQ</p>
      </div>
      <div className={styles.w2}>
        <span className="mono">tracker</span>
        <div className={styles.spark}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={styles.w3}>
        <span className="mono">pomodoro</span>
        <b>24:12</b>
      </div>
    </div>
  );
}

export function ProductProof() {
  const reduce = useReducedMotion();

  return (
    <section className={`section ${styles.section}`} id="product">
      <div className="shell">
        <div className={styles.head}>
          <p className="eyebrow">как выглядит</p>
          <h2 className="h2">Не абстракция — рабочие экраны</h2>
          <p className="lead">
            Четыре пространства, которые закрывают реальные сценарии. Дальше
            можно зайти внутрь и собрать свою карту.
          </p>
        </div>

        <div className={styles.grid}>
          {scenes.map((s, i) => (
            <motion.article
              key={s.id}
              className={styles.card}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.25 },
                    transition: {
                      duration: 0.55,
                      delay: i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
            >
              <Preview kind={s.kind} />
              <div className={styles.meta}>
                <h3 className="display">{s.name}</h3>
                <p>{s.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
