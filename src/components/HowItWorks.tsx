"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    title: "Поставь",
    body: "Выбери направление, узел навыка или задачу на 12 недель. Atlas фиксирует точку старта.",
  },
  {
    title: "Сделай",
    body: "Закрывай чекпоинты, отмечай дни tech/creative, запускай помодоро и трекеры.",
  },
  {
    title: "Увидь сдвиг",
    body: "Оценки круга жизни, XP и прогресс по трекерам показывают, где рост, а где откат.",
  },
];

export function HowItWorks() {
  const reduce = useReducedMotion();

  return (
    <section className={`section ${styles.section}`} id="how">
      <div className="shell">
        <div className={styles.head}>
          <p className="eyebrow">как это стыкуется</p>
          <h2 className="h2">Три шага. Без лишней магии.</h2>
          <p className="lead">
            Один и тот же цикл в любом модуле: зафиксировал → сделал → увидел
            результат на карте.
          </p>
        </div>

        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className={styles.step}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.4 },
                    transition: {
                      duration: 0.55,
                      delay: i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
            >
              <div className={styles.numWrap}>
                <span className={`${styles.num} display`}>{i + 1}</span>
                {i < steps.length - 1 ? <span className={styles.line} aria-hidden /> : null}
              </div>
              <div>
                <h3 className={`${styles.title} display`}>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
