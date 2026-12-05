"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { Controls } from "@/components/Controls";
import { Hud } from "@/components/Hud";
import { useYardStore } from "@/store/yardStore";

const YardScene = dynamic(() => import("@/components/scene/YardScene").then((mod) => mod.YardScene), {
  ssr: false,
  loading: () => <div className="canvas-fallback">Loading RELAY YARD. Procedural tracks and lights are preparing.</div>,
});

export function RelayYardApp() {
  const issueCommand = useYardStore((state) => state.issueCommand);
  const toggleCamera = useYardStore((state) => state.toggleCamera);
  const setHelpOpen = useYardStore((state) => state.setHelpOpen);
  const helpOpen = useYardStore((state) => state.helpOpen);
  const setPaused = useYardStore((state) => state.setPaused);
  const paused = useYardStore((state) => state.paused);
  const resetSeed = useYardStore((state) => state.resetSeed);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat) return;
      if (event.target instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === "arrowup" || key === "arrowdown" || key === " ") event.preventDefault();
      if (key === "w" || key === "arrowup") issueCommand({ type: "setThrottle", value: 1 });
      if (key === "s" || key === "arrowdown") issueCommand({ type: "setThrottle", value: -1 });
      if (key === "x") issueCommand({ type: "stop" });
      if (key === " ") issueCommand({ type: "brake", value: true });
      if (key === "e") issueCommand({ type: "couple" });
      if (key === "q") issueCommand({ type: "uncouple" });
      if (key === "r") issueCommand({ type: "throwSwitch", id: "hump-in" });
      if (key === "c") toggleCamera();
      if (key === "t") issueCommand({ type: "moveCrane", axis: "z", delta: -1 });
      if (key === "h") setHelpOpen(!helpOpen);
      if (key === "p") setPaused(!paused);
      if (key === "n") resetSeed(`relay-${Date.now()}`);
    }
    function onKeyUp(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      if (key === " ") issueCommand({ type: "brake", value: false });
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => { window.removeEventListener("keydown", onKeyDown); window.removeEventListener("keyup", onKeyUp); };
  }, [issueCommand, toggleCamera, setHelpOpen, helpOpen, setPaused, paused, resetSeed]);

  return (
    <main className="app-shell">
      <h1 className="sr-only">RELAY YARD</h1>
      <section className="scene-shell" aria-label="RELAY YARD 3D scene">
        <YardScene />
        <div className="scene-overlay"><Hud /></div>
      </section>
      <Controls />
    </main>
  );
}
