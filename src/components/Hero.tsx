"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { theme, modeHint, label } = useTheme();
  const reduce = useReducedMotion();
  const isDay = theme === "day";

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease },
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
              <span className={styles.titleSoft}>а не список дел</span>
            </h1>
          </motion.div>

          <motion.p className={styles.tagline} {...fade(0.15)}>
            Собери навыки, план на 12 недель, дни tech/creative и живую доску
            в одном месте. Всегда видно, куда ты двигаешься — и что делать
            дальше.
          </motion.p>

          <motion.div className={styles.ctaRow} {...fade(0.22)}>
            <a href="/app" className={`btn-primary ${styles.ctaMain}`}>
              Открыть Atlas
              <span aria-hidden>→</span>
            </a>
            <a href="#product" className={`btn-secondary ${styles.ctaAlt}`}>
              Сначала посмотреть экраны
            </a>
          </motion.div>

          <motion.div className={styles.trust} {...fade(0.3)}>
            <span className={styles.trustItem}>
              <i aria-hidden />4 рабочих модуля
            </span>
            <span className={styles.trustItem}>
              <i aria-hidden />без перегруза
            </span>
            <span className={`${styles.trustItem} mono`}>{label}</span>
          </motion.div>

          <motion.p className={`${styles.mode} mono`} {...fade(0.36)}>
            {modeHint}
          </motion.p>
        </div>

        <motion.div
          className={styles.portrait}
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, x: 22 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.95, delay: 0.1, ease },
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

            <div className={styles.chip}>
              <div>
                <span className={`${styles.chipK} mono`}>сейчас на карте</span>
                <strong>SkillQuest · узел 3</strong>
              </div>
              <span className={styles.chipVal}>+12 XP</span>
            </div>
          </div>

          <a href="#problem" className={`${styles.scrollCue} mono`}>
            <span className={styles.scrollMouse} aria-hidden />
            дальше — зачем это нужно
          </a>
        </motion.div>
      </div>
    </section>
  );
}
