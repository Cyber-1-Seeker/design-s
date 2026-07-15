"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./Gallery.module.css";

const shots = [
  {
    src: "/images/hero-night1.jpg",
    label: "Ночь · хранитель",
    span: "wide" as const,
  },
  {
    src: "/images/hero-day1.jpg",
    label: "День · свет",
    span: "normal" as const,
  },
  {
    src: "/images/zone-skillquest.jpg",
    label: "SkillQuest",
    span: "normal" as const,
  },
  {
    src: "/images/zone-productivity.jpg",
    label: "Productivity",
    span: "normal" as const,
  },
  {
    src: "/images/zone-dualday.jpg",
    label: "Dual-Day",
    span: "normal" as const,
  },
  {
    src: "/images/zone-dashboard.jpg",
    label: "Dashboard",
    span: "wide" as const,
  },
];

export function Gallery() {
  const reduce = useReducedMotion();

  return (
    <section className={`section ${styles.section}`} id="gallery">
      <div className="shell">
        <div className={styles.head}>
          <p className="eyebrow">образы Atlas</p>
          <h2 className="h2">Одна вселенная. Несколько ликов.</h2>
          <p className="lead">
            Хранитель карты, зоны модулей и созвездия — визуальный язык системы
            роста, а не случайный коллаж.
          </p>
        </div>

        <div className={styles.grid}>
          {shots.map((s, i) => (
            <motion.figure
              key={s.src + s.label}
              className={`${styles.card} ${s.span === "wide" ? styles.wide : ""}`}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.25 },
                    transition: {
                      duration: 0.5,
                      delay: i * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
            >
              <Image
                src={s.src}
                alt={s.label}
                fill
                sizes="(max-width: 800px) 100vw, 40vw"
                className={styles.img}
              />
              <figcaption className={`${styles.cap} mono`}>{s.label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
