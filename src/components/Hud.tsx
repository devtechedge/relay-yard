"use client";

import { scoreSummary, useYardStore } from "@/store/yardStore";

export function Hud() {
  const snapshot = useYardStore((state) => state.snapshot);
  const paused = useYardStore((state) => state.paused);
  const shipmentComplete = snapshot.shipmentComplete;
  const speedKmh = Math.round(Math.abs(snapshot.shunter.speed) * 3.6 * 10) / 10;
  const throttle = snapshot.shunter.throttle;
  const notch = throttle > 0 ? "F" : throttle < 0 ? "R" : "0";
  const humpRoute = snapshot.switches["hump-in"].route;
  return (
    <div className="hud">
      <div className="hud-title">
        <strong>RELAY YARD</strong>
        <span>{snapshot.seed}</span>
      </div>
      <div className="hud-grid" data-speed-kmh={speedKmh} data-track={snapshot.shunter.trackId} data-throttle={throttle} data-hump-route={humpRoute} data-shunter-position={Math.round(snapshot.shunter.position * 100) / 100} data-crane-x={snapshot.crane.target[0]}>
        <span>Score <b>{Math.round(snapshot.score.total)}</b></span>
        <span>Speed <b>{speedKmh} km/h</b></span>
        <span>Coupled <b>{snapshot.shunter.coupledCarIds.length}</b></span>
        <span>Route <b>{shipmentComplete ? "complete" : "open"}</b></span>
      </div>
      <p className="hud-summary">{scoreSummary(snapshot.score)}</p>
      <p className="hud-status" aria-live="polite">{paused ? "Paused" : "Operator active"} / track {snapshot.shunter.trackId} / notch {notch} / hump-in {humpRoute}</p>
    </div>
  );
}
