"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Manifesto.module.css";

export function Manifesto() {
  const reduce = useReducedMotion();

  return (
    <section className={`section ${styles.section}`} aria-label="Манифест">
      <div className="shell">
        <motion.p
          className={`${styles.text} display`}
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 18 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.5 },
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          Рост — это <span className={styles.accent}>карта</span>, а не гонка.
          <span className={styles.fade}> Каждое направление заслуживает своей отметки.</span>
        </motion.p>
      </div>
    </section>
  );
}
