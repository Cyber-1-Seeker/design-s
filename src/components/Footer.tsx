"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./Footer.module.css";

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className={styles.footer} id="join">
      <div className={`shell ${styles.panel}`}>
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.4 },
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          <p className="eyebrow">дальше</p>
          <h2 className={`${styles.title} display`}>
            Открой карту
            <br />
            и поставь первую точку
          </h2>
          <p className={styles.note}>
            Сейчас это вход в Atlas. Следом — главная вкладка и рабочие модули.
            Без спешки, с ясным следующим шагом.
          </p>
          <div className={styles.actions}>
            <a
              href="#"
              className="btn-primary"
              onClick={(e) => e.preventDefault()}
            >
              Войти в Atlas
              <span aria-hidden>→</span>
            </a>
            <a href="#map" className="btn-ghost">
              Ещё раз посмотреть карту
            </a>
          </div>
        </motion.div>
      </div>

      <div className={`shell ${styles.bottom}`}>
        <span className="mono">© 2026 Atlas</span>
        <div className={styles.links}>
          <a href="#problem">Зачем</a>
          <a href="#product">Как выглядит</a>
          <a href="#map">Карта</a>
        </div>
      </div>
    </footer>
  );
}
