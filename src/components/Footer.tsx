"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import styles from "./Footer.module.css";

export function Footer() {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const isDay = theme === "day";

  return (
    <footer className={styles.footer} id="join">
      <div className={`shell ${styles.panel}`}>
        <motion.div
          className={styles.card}
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.4 },
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          <div className={styles.cardArt} aria-hidden>
            <Image
              src={isDay ? "/images/hero-day.jpg" : "/images/hero-night.jpg"}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.cardArtImg}
            />
            <div className={styles.cardArtVeil} />
          </div>

          <div className={styles.cardBody}>
            <div>
              <p className="eyebrow">следующий шаг</p>
              <h2 className={`${styles.title} display`}>
                Открой карту
                <br />
                и поставь первую точку
              </h2>
              <p className={styles.note}>
                Один клик — вход в Atlas. Карта, дорожка и живая доска уже
                ждут. Можно начать с малого.
              </p>
            </div>
            <div className={styles.actions}>
              <a href="/app" className="btn-primary">
                Войти в Atlas
                <span aria-hidden>→</span>
              </a>
              <a href="/app" className="btn-secondary">
                Сразу на доску
              </a>
              <p className={`${styles.hint} mono`}>
                демо · day/night · карта и дорожка
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={`shell ${styles.bottom}`}>
        <span className="mono">© 2026 Atlas</span>
        <div className={styles.links}>
          <a href="#problem">Зачем</a>
          <a href="#product">Экраны</a>
          <a href="#gallery">Образы</a>
          <a href="/app">Карта</a>
        </div>
      </div>
    </footer>
  );
}
