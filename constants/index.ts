// ─── Brand Colors ──────────────────────────────────────────────────────────
export const COLORS = {
  bg:           "#0A0A0A",
  surface:      "rgba(255,255,255,0.04)",
  surfaceHover: "rgba(255,255,255,0.08)",
  border:       "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.15)",

  orange:       "#FF4D00",
  orangeLight:  "#FF8C00",
  green:        "#39FF88",
  red:          "#FF3A6E",
  blue:         "#00C2FF",
  yellow:       "#FFD166",

  textPrimary:  "#FFFFFF",
  textSecond:   "rgba(255,255,255,0.5)",
  textMuted:    "rgba(255,255,255,0.25)",
};

// ─── Player Territory Colors ───────────────────────────────────────────────
export const PLAYER_COLORS = [
  "#FF4D00", // you (orange)
  "#00C2FF", // rival 1
  "#39FF88", // rival 2
  "#FF3A6E", // rival 3
  "#FFD166", // rival 4
  "#C77DFF", // rival 5
];

// ─── H3 Territory Config ───────────────────────────────────────────────────
export const H3_RESOLUTION = 9; // ~200m hex cells — good for walking/running

// ─── Activity Types ────────────────────────────────────────────────────────
export const ACTIVITY_TYPES = {
  walk: { label: "Walk",  icon: "🚶", minSpeed: 0,   maxSpeed: 2.5 },
  jog:  { label: "Jog",   icon: "🐌", minSpeed: 2.5, maxSpeed: 4.5 },
  run:  { label: "Run",   icon: "🏃", minSpeed: 4.5, maxSpeed: 99  },
};

// ─── Zone Defense Config ───────────────────────────────────────────────────
export const ZONE_CONFIG = {
  defenseWindowHours: 24,    // zone defended if visited in last 24h
  conquestDurationMs: 3000,  // ms to hold position before zone is claimed
  decayDays: 3,              // unclaimed zone reverts to neutral after 3 days
};
