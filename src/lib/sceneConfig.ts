export const PALETTE = {
  asphalt: "#111417",
  railSteel: "#56616A",
  brakeRed: "#C23B35",
  signalAmber: "#F4B84A",
  sodiumOrange: "#D98236",
  moonlight: "#A9C3D6",
  foggedConcrete: "#879096",
  paperWhite: "#F2EEE6",
  nightSky: "#0B1015",
  warmLight: "#FFD39A",
  cable: "#2E343A",
} as const;

export const CAMERA_PRESETS = {
  operator: { position: [24, 18, 30], target: [0, 1.5, 0] },
  chase: { position: [-12, 4.5, 10], target: [0, 1.2, 0] },
  overview: { position: [0, 115, 120], target: [0, 0, 0] },
  crane: { position: [10, 16, 10], target: [0, 1.5, 0] },
  free: { position: [18, 10, 18], target: [0, 1, 0] },
} as const;

export type CameraMode = keyof typeof CAMERA_PRESETS;

export const TRACK_IDS = ["inbound", "hump", "sorting-1", "sorting-2", "sorting-3", "outbound"] as const;
export type TrackId = (typeof TRACK_IDS)[number];

export const SWITCH_IDS = ["hump-in", "lane-1", "lane-2", "lane-3", "outbound"] as const;
export type SwitchId = (typeof SWITCH_IDS)[number];

export const YARD_SIZE = 480;
export const GAUGE = 1.435;
export const CAR_LENGTH = 13.4;
export const CAR_WIDTH = 3.05;
export const CAR_HEIGHT = 4.1;
export const MAX_YARD_SPEED_KMH = 8;
export const MAX_YARD_SPEED = MAX_YARD_SPEED_KMH / 3.6;
export const COUPLING_DISTANCE = 0.55;
export const COUPLING_SPEED = 0.8;
export const SWITCH_THROW_SECONDS = 2.4;
export const BRAKE_DECEL = 1.2;

export const HOTSPOTS = [
  { id: "hump-switch", label: "Hump switch", target: [-8, 0.4, -12], trackId: "hump" as TrackId },
  { id: "outbound-switch", label: "Outbound switch", target: [14, 0.4, 8], trackId: "outbound" as TrackId },
  { id: "crane", label: "Crane", target: [0, 12, -18], trackId: "hump" as TrackId },
  { id: "control-tower", label: "Control tower", target: [-28, 8, -28], trackId: "inbound" as TrackId },
] as const;

export const TRACKS: Record<TrackId, { from: [number, number, number]; to: [number, number, number]; lane: number }> = {
  inbound: { from: [-190, 0.15, -38], to: [-18, 0.15, -38], lane: -38 },
  hump: { from: [-18, 0.15, -38], to: [22, 0.15, -12], lane: -18 },
  "sorting-1": { from: [-20, 0.15, -8], to: [180, 0.15, -8], lane: -8 },
  "sorting-2": { from: [-20, 0.15, 0], to: [180, 0.15, 0], lane: 0 },
  "sorting-3": { from: [-20, 0.15, 8], to: [180, 0.15, 8], lane: 8 },
  outbound: { from: [14, 0.15, 8], to: [190, 0.15, 8], lane: 8 },
};
