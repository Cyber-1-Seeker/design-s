"use client";

import { useCallback, useEffect, useState } from "react";
import type { MapPin, TerritoryId } from "@/lib/mapData";
import type { PathStop } from "@/lib/pathData";
import { MapChrome, type AppMode } from "./MapChrome";
import { MapCanvas } from "./MapCanvas";
import { MapPanel } from "./MapPanel";
import { PathTrail } from "./PathTrail";
import styles from "./AtlasMap.module.css";

export function AtlasMap() {
  const [mode, setMode] = useState<AppMode>("map");
  const [focus, setFocus] = useState<TerritoryId | null>(null);
  const [pin, setPin] = useState<MapPin | null>(null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [pathTarget, setPathTarget] = useState<TerritoryId | null>(null);
  const [traveling, setTraveling] = useState(false);

  useEffect(() => {
    const openDash = () => {
      setMode("map");
      setPin(null);
      setFocus("db");
      setPanelOpen(true);
      setTraveling(false);
      setPathTarget(null);
    };
    window.addEventListener("atlas:open-dashboard", openDash);
    return () => window.removeEventListener("atlas:open-dashboard", openDash);
  }, []);

  const openTerritory = useCallback(
    (id: TerritoryId) => {
      setPin(null);
      setPanelOpen(true);
      if (mode === "path") {
        setPathTarget(id);
        return;
      }
      setFocus(id);
    },
    [mode],
  );

  const selectPin = useCallback((p: MapPin) => {
    setPin(p);
    setFocus(p.territory);
    setPanelOpen(true);
  }, []);

  const clearFocus = useCallback(() => {
    setFocus(null);
    setPin(null);
    setPanelOpen(true);
  }, []);

  const home = useCallback(() => {
    setFocus(null);
    setPin(null);
    setPanelOpen(true);
    setPathTarget(null);
  }, []);

  const closePanel = useCallback(() => {
    if (focus || pin) {
      setFocus(null);
      setPin(null);
      setPanelOpen(true);
      return;
    }
    setPanelOpen(false);
  }, [focus, pin]);

  const onModeChange = useCallback((m: AppMode) => {
    setMode(m);
    setPin(null);
    setFocus(null);
    setTraveling(false);
    setPathTarget(null);
    setPanelOpen(true);
  }, []);

  const onArrive = useCallback((stop: PathStop) => {
    setTraveling(false);
    if (stop.territory) {
      setFocus(stop.territory);
      setPanelOpen(true);
    } else {
      setFocus(null);
      setPanelOpen(true);
    }
  }, []);

  return (
    <div className={styles.shell}>
      <MapChrome
        focus={focus}
        mode={mode}
        onModeChange={onModeChange}
        onHome={home}
      />

      <div className={`${styles.stage} ${panelOpen ? styles.withPanel : ""}`}>
        {mode === "map" ? (
          <MapCanvas
            focus={focus}
            selectedPin={pin?.id ?? null}
            onSelectTerritory={openTerritory}
            onSelectPin={selectPin}
            onClearFocus={clearFocus}
          />
        ) : (
          <div className={styles.pathLayer}>
            <PathTrail
              pathTarget={pathTarget}
              onPathTargetConsumed={() => setPathTarget(null)}
              onTravelStart={() => {
                setTraveling(true);
                setPanelOpen(true);
              }}
              onArrive={onArrive}
            />
          </div>
        )}

        {panelOpen ? (
          <MapPanel
            focus={focus}
            pin={pin}
            open={panelOpen}
            mode={mode}
            traveling={mode === "path" && traveling}
            onClose={closePanel}
            onOpenTerritory={openTerritory}
          />
        ) : (
          <button
            type="button"
            className={styles.reopen}
            onClick={() => setPanelOpen(true)}
          >
            Открыть панель →
          </button>
        )}
      </div>

      {mode === "map" ? (
        <div className={styles.legend}>
          <span>
            <i className={styles.lZone} /> зона модуля
          </span>
          <span>
            <i className={styles.lPin} /> точка
          </span>
          <span>
            <i className={styles.lYou} /> ты
          </span>
          <span className={styles.legendHint}>
            {focus ? "клик по фону — обзор" : "выбери зону или точку"}
          </span>
        </div>
      ) : (
        <div className={`${styles.legend} ${styles.legendPath}`}>
          <span>
            <i className={styles.lPath} /> маршрут
          </span>
          <span>
            <i className={styles.lYou} /> путник
          </span>
          <span className={styles.legendHint}>
            {traveling ? "идёт к остановке…" : "нажми остановку внизу"}
          </span>
        </div>
      )}
    </div>
  );
}
