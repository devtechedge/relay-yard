"use client";

import { scoreSummary, useYardStore } from "@/store/yardStore";

export function Hud() {
  const snapshot = useYardStore((state) => state.snapshot);
  const paused = useYardStore((state) => state.paused);
  const shipmentComplete = snapshot.shipmentComplete;
  const speedKmh = Math.round(Math.abs(snapshot.shunter.speed) * 3.6 * 10) / 10;
  return (
    <div className="hud" aria-live="polite">
      <div className="hud-title">
        <strong>RELAY YARD</strong>
        <span>{snapshot.seed}</span>
      </div>
      <div className="hud-grid">
        <span>Score <b>{Math.round(snapshot.score.total)}</b></span>
        <span>Speed <b>{speedKmh} km/h</b></span>
        <span>Coupled <b>{snapshot.shunter.coupledCarIds.length}</b></span>
        <span>Route <b>{shipmentComplete ? "complete" : "open"}</b></span>
      </div>
      <p className="hud-summary">{scoreSummary(snapshot.score)}</p>
      <p className="hud-status">{paused ? "Paused" : "Operator active"} / track {snapshot.shunter.trackId}</p>
    </div>
  );
}
