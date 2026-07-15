"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { theme, modeHint } = useTheme();
  const reduce = useReducedMotion();
  const isDay = theme === "day";

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.stage} aria-hidden>
        <div className={styles.bleed}>
          <Image
            src="/images/hero-night1.jpg"
            alt=""
            fill
            priority
            sizes="70vw"
            className={`${styles.bleedImg} ${!isDay ? styles.on : styles.off}`}
          />
          <Image
            src="/images/hero-day1.jpg"
            alt=""
            fill
            priority
            sizes="70vw"
            className={`${styles.bleedImg} ${isDay ? styles.on : styles.off}`}
          />
        </div>
        <div className={styles.side} />
        <div className={styles.vignette} />
        <div className={styles.bottom} />
        <div className={styles.orb} />
      </div>

      <div className={`shell ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.p className="eyebrow" {...fade(0.02)}>
            личная система роста
          </motion.p>

          <motion.div {...fade(0.08)}>
            <p className={`${styles.wordmark} display`}>Atlas</p>
            <h1 id="hero-title" className={`${styles.title} display`}>
              Карта роста,
              <br />
              а не список дел
            </h1>
          </motion.div>

          <motion.p className={styles.tagline} {...fade(0.16)}>
            Навыки, план на 12 недель, дни tech/creative и доска с живыми
            виджетами — в одной понятной системе. Видно, куда ты двигаешься.
          </motion.p>

          <motion.div className={styles.ctaRow} {...fade(0.24)}>
            <a href="#join" className="btn-primary">
              Открыть Atlas
              <span aria-hidden>→</span>
            </a>
            <a href="#product" className="btn-ghost">
              Как это выглядит
              <span aria-hidden>↓</span>
            </a>
          </motion.div>

          <motion.p className={`${styles.mode} mono`} {...fade(0.32)}>
            {modeHint}
          </motion.p>
        </div>

        <motion.div
          className={styles.portrait}
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, x: 24 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 1, delay: 0.12, ease },
              })}
        >
          <div className={styles.plate}>
            <Image
              src="/images/hero-night1.jpg"
              alt="Хранитель карты Atlas"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 480px"
              className={`${styles.plateImg} ${!isDay ? styles.on : styles.off}`}
            />
            <Image
              src="/images/hero-day1.jpg"
              alt="Хранитель карты Atlas"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 480px"
              className={`${styles.plateImg} ${isDay ? styles.on : styles.off}`}
            />
            <div className={styles.scrim} />

            {/* One HUD chip only — restraint */}
            <div className={styles.chip}>
              <div>
                <span className={`${styles.chipK} mono`}>сейчас на карте</span>
                <strong>SkillQuest · узел 3</strong>
              </div>
              <span className={styles.chipVal}>+12 XP</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div className={`shell ${styles.promise}`} {...fade(0.38)}>
        <div>
          <strong className="display">4</strong>
          <span>рабочих пространства</span>
        </div>
        <div>
          <strong className="display">12</strong>
          <span>недель в цикле плана</span>
        </div>
        <div>
          <strong className="display">1</strong>
          <span>карта вместо хаоса</span>
        </div>
      </motion.div>
    </section>
  );
}
