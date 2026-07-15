"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { MapPin, TerritoryId } from "@/lib/mapData";
import { territoryById } from "@/lib/mapData";
import type { AppMode } from "./MapChrome";
import { SkillQuestView } from "./views/SkillQuestView";
import { ProductivityView } from "./views/ProductivityView";
import { DualDayView } from "./views/DualDayView";
import { DashboardView } from "./views/DashboardView";
import { OverviewView } from "./views/OverviewView";
import styles from "./MapPanel.module.css";

type Props = {
  focus: TerritoryId | null;
  pin: MapPin | null;
  open: boolean;
  mode: AppMode;
  traveling?: boolean;
  onClose: () => void;
  onOpenTerritory: (id: TerritoryId) => void;
};

function View({
  focus,
  mode,
  onOpenTerritory,
}: {
  focus: TerritoryId | null;
  mode: AppMode;
  onOpenTerritory: (id: TerritoryId) => void;
}) {
  if (!focus) return <OverviewView mode={mode} onOpen={onOpenTerritory} />;
  if (focus === "sq") return <SkillQuestView />;
  if (focus === "pr") return <ProductivityView />;
  if (focus === "dd") return <DualDayView />;
  return <DashboardView />;
}

export function MapPanel({
  focus,
  pin,
  open,
  mode,
  traveling,
  onClose,
  onOpenTerritory,
}: Props) {
  const reduce = useReducedMotion();
  const t = focus ? territoryById(focus) : null;

  return (
    <aside
      className={`${styles.panel} ${open ? styles.open : ""}`}
      aria-label="Рабочий слой"
    >
      <div className={styles.top}>
        <div className={styles.topText}>
          <p className={`${styles.k} mono`}>
            {traveling
              ? "путник в пути…"
              : t
                ? `пространство · ${t.code}`
                : mode === "path"
                  ? "дорожка · обзор"
                  : "карта · обзор"}
          </p>
          <p className={styles.sub}>
            {pin ? (
              <>
                Выбрано: <strong>{pin.title}</strong>
              </>
            ) : t ? (
              t.subtitle
            ) : mode === "path" ? (
              "Выбери остановку — откроется контент"
            ) : (
              "Кликни зону или точку на карте"
            )}
          </p>
        </div>
        <div className={styles.topActions}>
          {focus || pin ? (
            <button type="button" className={styles.iconBtn} onClick={onClose}>
              ← Обзор
            </button>
          ) : null}
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={focus ? "К обзору" : "Свернуть панель"}
            title={focus ? "К обзору" : "Свернуть"}
          >
            ✕
          </button>
        </div>
      </div>

      {traveling ? (
        <div className={styles.travelBanner}>
          <span className={styles.travelDot} aria-hidden />
          Идём по дорожке… детали откроются по прибытии
        </div>
      ) : null}

      {pin && !traveling ? (
        <div className={styles.pinBanner}>
          <span className={`${styles.pinK} mono`}>{pin.kind}</span>
          <strong>{pin.title}</strong>
          <span>{pin.meta}</span>
          <button
            type="button"
            className={styles.pinGo}
            onClick={() => onOpenTerritory(pin.territory)}
          >
            Открыть {territoryById(pin.territory).title} →
          </button>
        </div>
      ) : null}

      <div className={styles.body}>
        <AnimatePresence mode="wait">
          <motion.div
            key={traveling ? "travel" : (focus ?? "overview")}
            className={styles.bodyInner}
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -8 },
                  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            {traveling ? (
              <div className={styles.travelPlaceholder}>
                <p className={`${styles.k} mono`}>ожидание</p>
                <h3 className="display">Путник в пути</h3>
                <p>
                  Скоро откроется пространство. Можно выбрать другую остановку
                  внизу.
                </p>
              </div>
            ) : (
              <View
                focus={focus}
                mode={mode}
                onOpenTerritory={onOpenTerritory}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  );
}
