"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import styles from "./DashboardBoard.module.css";

export type DashWidget = {
  id: string;
  source: string;
  title: string;
  body: string;
  accent: string;
  x: number;
  y: number;
  w: number;
};

const STORAGE_KEY = "atlas-dashboard-v1";

const DEFAULT_WIDGETS: DashWidget[] = [
  {
    id: "sq-1",
    source: "SkillQuest",
    title: "Алгоритмы · узел 3",
    body: "2 задачи до следующей ветки",
    accent: "#c4a8ff",
    x: 24,
    y: 28,
    w: 168,
  },
  {
    id: "tr-1",
    source: "Трекер",
    title: "Печать · 61 wpm",
    body: "Рост +12 за неделю",
    accent: "#8ec5ff",
    x: 220,
    y: 40,
    w: 160,
  },
  {
    id: "lw-1",
    source: "Круг жизни",
    title: "Среднее 7.2",
    body: "6 направлений",
    accent: "#9ae6b4",
    x: 48,
    y: 160,
    w: 148,
  },
  {
    id: "dd-1",
    source: "Dual-Day",
    title: "TECH · сегодня",
    body: "3 блока · ~1.5 ч",
    accent: "#f0a0c8",
    x: 220,
    y: 168,
    w: 156,
  },
  {
    id: "pm-1",
    source: "Помодоро",
    title: "24:12",
    body: "фокус-сессия",
    accent: "#ffc857",
    x: 130,
    y: 280,
    w: 140,
  },
];

const LIBRARY = [
  {
    id: "lib-task",
    source: "Productivity",
    title: "Неделя 4 · приоритет",
    body: "Закрыть 3 задачи",
    accent: "#8ec5ff",
  },
  {
    id: "lib-skill",
    source: "SkillQuest",
    title: "TypeScript mid",
    body: "2 / 5 узлов",
    accent: "#c4a8ff",
  },
  {
    id: "lib-note",
    source: "Заметка",
    title: "Идея для UI",
    body: "Стеклянные карточки + soft glow",
    accent: "#f0a0c8",
  },
] as const;

function loadWidgets(): DashWidget[] {
  if (typeof window === "undefined") return DEFAULT_WIDGETS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WIDGETS;
    const parsed = JSON.parse(raw) as DashWidget[];
    if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_WIDGETS;
    return parsed;
  } catch {
    return DEFAULT_WIDGETS;
  }
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function DashboardBoard() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [widgets, setWidgets] = useState<DashWidget[]>(DEFAULT_WIDGETS);
  const [ready, setReady] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    w: number;
  } | null>(null);

  useEffect(() => {
    setWidgets(loadWidgets());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
  }, [widgets, ready]);

  const onPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>, id: string) => {
      if (e.button !== 0) return;
      const w = widgets.find((x) => x.id === id);
      if (!w) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraggingId(id);
      setSelectedId(id);
      dragRef.current = {
        id,
        startX: e.clientX,
        startY: e.clientY,
        origX: w.x,
        origY: w.y,
        w: w.w,
      };
    },
    [widgets],
  );

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    const board = boardRef.current;
    if (!d || !board) return;
    const rect = board.getBoundingClientRect();
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const ww = d.w;
    const wh = 96;

    setWidgets((prev) =>
      prev.map((w) =>
        w.id === d.id
          ? {
              ...w,
              x: clamp(d.origX + dx, 8, Math.max(8, rect.width - ww - 8)),
              y: clamp(d.origY + dy, 8, Math.max(8, rect.height - wh - 8)),
            }
          : w,
      ),
    );
  }, []);

  const endDrag = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
    }
    dragRef.current = null;
    setDraggingId(null);
  }, []);

  const addFromLibrary = (item: (typeof LIBRARY)[number]) => {
    const board = boardRef.current;
    const rect = board?.getBoundingClientRect();
    const id = `${item.id}-${Date.now()}`;
    setWidgets((prev) => [
      ...prev,
      {
        id,
        source: item.source,
        title: item.title,
        body: item.body,
        accent: item.accent,
        x: 40 + (prev.length % 3) * 24,
        y: 40 + (prev.length % 4) * 20,
        w: 160,
      },
    ]);
    setSelectedId(id);
    void rect;
  };

  const removeSelected = () => {
    if (!selectedId) return;
    setWidgets((prev) => prev.filter((w) => w.id !== selectedId));
    setSelectedId(null);
  };

  const resetLayout = () => {
    setWidgets(DEFAULT_WIDGETS);
    setSelectedId(null);
  };

  return (
    <div className={styles.root}>
      <header className={styles.head}>
        <p className={`${styles.kicker} mono`}>Dashboard · DnD</p>
        <h2 className={`${styles.title} display`}>Живая доска</h2>
        <p className={styles.lead}>
          <strong>DnD</strong> = <em>Drag and Drop</em>: зажми карточку и
          перетащи. Как стикеры на столе — собираешь важное из SkillQuest,
          Productivity и Dual-Day в одном месте.
        </p>
      </header>

      <div className={styles.hint}>
        <span className={styles.hintStep}>
          <b>1</b> Зажми карточку
        </span>
        <span className={styles.hintStep}>
          <b>2</b> Перетащи
        </span>
        <span className={styles.hintStep}>
          <b>3</b> Отпусти — позиция сохранится
        </span>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.lib}>
          <span className={`${styles.libLabel} mono`}>добавить с модулей</span>
          {LIBRARY.map((item) => (
            <button
              key={item.id}
              type="button"
              className={styles.libBtn}
              style={{ ["--w-accent" as string]: item.accent }}
              onClick={() => addFromLibrary(item)}
            >
              + {item.source}
            </button>
          ))}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.ghostBtn}
            onClick={removeSelected}
            disabled={!selectedId}
          >
            Убрать
          </button>
          <button type="button" className={styles.ghostBtn} onClick={resetLayout}>
            Сбросить
          </button>
        </div>
      </div>

      <div ref={boardRef} className={styles.board}>
        <div className={styles.boardLabel} aria-hidden>
          холст · drag widgets
        </div>

        {widgets.map((w) => {
          const active = draggingId === w.id || selectedId === w.id;
          return (
            <div
              key={w.id}
              className={[
                styles.widget,
                active ? styles.widgetOn : "",
                draggingId === w.id ? styles.widgetDrag : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                left: w.x,
                top: w.y,
                width: w.w,
                ["--w-accent" as string]: w.accent,
                zIndex: draggingId === w.id ? 20 : selectedId === w.id ? 10 : 2,
              }}
              onPointerDown={(e) => onPointerDown(e, w.id)}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onClick={() => setSelectedId(w.id)}
              role="button"
              tabIndex={0}
              aria-grabbed={draggingId === w.id}
              aria-label={`${w.source}: ${w.title}. Перетащи для перемещения`}
            >
              <span className={styles.handle} aria-hidden>
                ⠿
              </span>
              <span className={`${styles.source} mono`}>{w.source}</span>
              <strong>{w.title}</strong>
              <p>{w.body}</p>
            </div>
          );
        })}
      </div>

      <p className={styles.note}>
        Раскладка пишется в браузер (localStorage). Обнови страницу — карточки
        останутся где оставил.
      </p>
    </div>
  );
}
