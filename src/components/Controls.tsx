"use client";

import { CameraMode, SWITCH_IDS } from "@/lib/sceneConfig";
import { useYardStore } from "@/store/yardStore";

export function Controls() {
  const issueCommand = useYardStore((state) => state.issueCommand);
  const setCameraMode = useYardStore((state) => state.setCameraMode);
  const toggleCamera = useYardStore((state) => state.toggleCamera);
  const cameraMode = useYardStore((state) => state.cameraMode);
  const reducedMotion = useYardStore((state) => state.reducedMotion);
  const setReducedMotion = useYardStore((state) => state.setReducedMotion);
  const quality = useYardStore((state) => state.quality);
  const setQuality = useYardStore((state) => state.setQuality);
  const paused = useYardStore((state) => state.paused);
  const setPaused = useYardStore((state) => state.setPaused);
  const helpOpen = useYardStore((state) => state.helpOpen);
  const setHelpOpen = useYardStore((state) => state.setHelpOpen);
  const resetSeed = useYardStore((state) => state.resetSeed);
  const throttle = useYardStore((state) => state.snapshot.shunter.throttle);

  return (
    <aside className="controls" aria-label="Relay Yard controls">
      <div className="button-row">
        <button type="button" aria-label="Forward" aria-pressed={throttle > 0} onClick={() => issueCommand({ type: "setThrottle", value: 1 })}>Forward</button>
        <button type="button" aria-label="Reverse" aria-pressed={throttle < 0} onClick={() => issueCommand({ type: "setThrottle", value: -1 })}>Reverse</button>
        <button type="button" aria-label="Stop" onClick={() => issueCommand({ type: "stop" })}>Stop</button>
        <button type="button" aria-label="Brake" onPointerDown={() => issueCommand({ type: "brake", value: true })} onPointerUp={() => issueCommand({ type: "brake", value: false })} onPointerLeave={() => issueCommand({ type: "brake", value: false })} onPointerCancel={() => issueCommand({ type: "brake", value: false })}>Brake</button>
      </div>
      <div className="button-row">
        <button type="button" aria-label="Couple" onClick={() => issueCommand({ type: "couple" })}>Couple</button>
        <button type="button" aria-label="Uncouple" onClick={() => issueCommand({ type: "uncouple" })}>Uncouple</button>
        <button type="button" aria-label="Recover" onClick={() => issueCommand({ type: "recover" })}>Recover</button>
      </div>
      <div className="button-row">
        {SWITCH_IDS.map((id) => <button key={id} type="button" aria-label={`Throw ${id}`} onClick={() => issueCommand({ type: "throwSwitch", id })}>{id}</button>)}
      </div>
      <div className="button-row">
        <button type="button" aria-label="Crane left" onClick={() => issueCommand({ type: "moveCrane", axis: "x", delta: -2 })}>Crane left</button>
        <button type="button" aria-label="Crane right" onClick={() => issueCommand({ type: "moveCrane", axis: "x", delta: 2 })}>Crane right</button>
        <button type="button" aria-label="Crane lower" onClick={() => issueCommand({ type: "moveCrane", axis: "y", delta: -1 })}>Crane lower</button>
        <button type="button" aria-label="Crane raise" onClick={() => issueCommand({ type: "moveCrane", axis: "y", delta: 1 })}>Crane raise</button>
      </div>
      <div className="button-row">
        <label>Camera <select value={cameraMode} onChange={(event) => setCameraMode(event.target.value as CameraMode)}><option value="operator">operator</option><option value="chase">chase</option><option value="overview">overview</option><option value="crane">crane</option><option value="free">free</option></select></label>
        <button type="button" aria-label="Next camera" onClick={toggleCamera}>Next camera</button>
      </div>
      <div className="button-row">
        <button type="button" aria-label="Pause" onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>
        <button type="button" aria-label="New seed" onClick={() => resetSeed(`relay-${Date.now()}`)}>New seed</button>
        <button type="button" aria-label="Reset" onClick={() => resetSeed("relay-yard")}>Reset</button>
        <button type="button" aria-label="Help" onClick={() => setHelpOpen(!helpOpen)}>Help</button>
      </div>
      <label className="check"><input type="checkbox" checked={reducedMotion} onChange={(event) => setReducedMotion(event.target.checked)} /> Reduced motion</label>
      <label>Quality <select value={quality} onChange={(event) => setQuality(event.target.value as "high" | "balanced" | "performance")}><option value="high">high</option><option value="balanced">balanced</option><option value="performance">performance</option></select></label>
      {helpOpen ? <div className="help"><h2>Controls</h2><p>W forward notch. S reverse notch. X stop. Space brake. E couple. Q uncouple. R throw hump switch. C camera. T crane control. H help. P pause. N new seed. Every button changes real state.</p></div> : null}
    </aside>
  );
}
