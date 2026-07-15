"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Problem.module.css";

const pains = [
  {
    title: "Задачи размазаны",
    body: "В заметках, чатах и голове. Нет одного места, где видно приоритет.",
  },
  {
    title: "Навыки без маршрута",
    body: "Учишься, но не понимаешь, какой следующий шаг и что уже закрыто.",
  },
  {
    title: "Прогресс невидим",
    body: "Дни проходят, а сдвиг по жизни и навыкам остаётся ощущением, не фактом.",
  },
];

export function Problem() {
  const reduce = useReducedMotion();

  return (
    <section className={`section ${styles.section}`} id="problem">
      <div className="shell">
        <div className={styles.head}>
          <p className="eyebrow">зачем Atlas</p>
          <h2 className="h2">Знакомый хаос</h2>
          <p className="lead">
            Когда всё важное живёт в разных местах, сложно держать курс. Atlas
            собирает рост в одну карту — спокойно и по делу.
          </p>
        </div>

        <div className={styles.grid}>
          {pains.map((p, i) => (
            <motion.article
              key={p.title}
              className={styles.card}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.35 },
                    transition: {
                      duration: 0.55,
                      delay: i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
            >
              <span className={`${styles.n} mono`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`${styles.title} display`}>{p.title}</h3>
              <p>{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
