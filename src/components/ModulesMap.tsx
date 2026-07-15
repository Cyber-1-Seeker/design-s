"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./ModulesMap.module.css";

type Node = {
  id: string;
  title: string;
  body: string;
  x: number;
  y: number;
  active?: boolean;
  soon?: boolean;
};

const nodes: Node[] = [
  {
    id: "sq",
    title: "SkillQuest",
    body: "Визуальная дорожка навыков: дерево заданий, чекпоинты, новые ветки мастерства.",
    x: 50,
    y: 18,
    active: true,
  },
  {
    id: "pr",
    title: "Productivity",
    body: "План на 12 недель, круг жизни по направлениям, трекеры и помодоро.",
    x: 18,
    y: 42,
  },
  {
    id: "dd",
    title: "Dual-Day",
    body: "Дни tech и creative с разными задачами — без смешения ритмов.",
    x: 82,
    y: 42,
  },
  {
    id: "db",
    title: "Dashboard",
    body: "Свободная доска: живые виджеты из других модулей на одном холсте.",
    x: 50,
    y: 68,
  },
  {
    id: "lg",
    title: "Languages",
    body: "Отдельная карта для языков. Подключится позже — уже отмечена на горизонте.",
    x: 22,
    y: 88,
    soon: true,
  },
  {
    id: "kv",
    title: "Knowledge",
    body: "Хранилище заметок и знаний. Отдельный сайт позже.",
    x: 78,
    y: 88,
    soon: true,
  },
];

export function ModulesMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("sq");
  const current = nodes.find((n) => n.id === active) ?? nodes[0];

  return (
    <section className={`section ${styles.section}`} id="map">
      <div className="shell">
        <div className={styles.head}>
          <p className="eyebrow">карта модулей</p>
          <h2 className="h2">Шесть пространств. Одна территория.</h2>
          <p className="lead">
            Наведи на узел — справа коротко, зачем он нужен. Четыре модуля
            рабочие сейчас, два ждут на горизонте.
          </p>
        </div>

        <div className={styles.layout}>
          <motion.div
            className={styles.map}
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.98 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true, amount: 0.3 },
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <svg className={styles.constellation} viewBox="0 0 100 100" aria-hidden>
              <path
                className={styles.path}
                d="M50 22 L22 42 M50 22 L78 42 M22 46 L50 66 M78 46 L50 66 M50 72 L26 86 M50 72 L74 86"
              />
            </svg>

            <div className={styles.you} aria-hidden>
              <span className={styles.youDot} />
              <span className={`${styles.youLabel} mono`}>ты</span>
            </div>

            {nodes.map((n) => (
              <button
                key={n.id}
                type="button"
                className={[
                  styles.node,
                  active === n.id ? styles.nodeActive : "",
                  n.soon ? styles.nodeSoon : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                onMouseEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onClick={() => setActive(n.id)}
                aria-pressed={active === n.id}
              >
                <span className={styles.dot} />
                <span className={styles.nodeTitle}>{n.title}</span>
                {n.soon ? <span className={`${styles.badge} mono`}>скоро</span> : null}
              </button>
            ))}
          </motion.div>

          <aside className={styles.panel} aria-live="polite">
            <p className={`${styles.panelK} mono`}>
              {current.soon ? "на горизонте" : "рабочее пространство"}
            </p>
            <h3 className={`${styles.panelTitle} display`}>{current.title}</h3>
            <p className={styles.panelBody}>{current.body}</p>
            {!current.soon ? (
              <a href="#how" className={styles.panelLink}>
                Как это стыкуется
                <span aria-hidden>→</span>
              </a>
            ) : (
              <p className={`${styles.panelSoon} mono`}>появится отдельным слоем</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
