import { create } from "zustand";

// ─── Types ─────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  colorIndex: number;
  zonesOwned: number;
  totalDistance: number; // km
  rank: number;
  streak: number;        // day streak
}

export interface Zone {
  h3Index: string;
  ownerId: string | null;
  ownerName: string | null;
  ownerColor: string | null;
  lastDefended: number | null; // timestamp
}

export interface Session {
  active: boolean;
  activityType: "walk" | "jog" | "run";
  startedAt: number | null;
  distanceKm: number;
  zonesClaimedThisRun: number;
  coordinates: { lat: number; lng: number }[];
}

export interface Notification {
  id: string;
  type: "attack" | "conquest" | "streak" | "friend";
  message: string;
  timestamp: number;
  read: boolean;
}

interface RuleItStore {
  // Auth
  user: User | null;
  isLoggedIn: boolean;
  setUser: (user: User) => void;
  logout: () => void;

  // Zones
  zones: Record<string, Zone>;
  setZone: (h3Index: string, zone: Zone) => void;
  claimZone: (h3Index: string) => void;

  // Session
  session: Session;
  startSession: (type: "walk" | "jog" | "run") => void;
  stopSession: () => void;
  updateSessionDistance: (km: number) => void;
  addSessionCoord: (lat: number, lng: number) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (n: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAllRead: () => void;
}

// ─── Store ─────────────────────────────────────────────────────────────────
export const useStore = create<RuleItStore>((set, get) => ({
  // ── Auth ──
  user: null,
  isLoggedIn: false,

  setUser: (user) => set({ user, isLoggedIn: true }),

  logout: () => set({ user: null, isLoggedIn: false }),

  // ── Zones ──
  zones: {},

  setZone: (h3Index, zone) =>
    set((s) => ({ zones: { ...s.zones, [h3Index]: zone } })),

  claimZone: (h3Index) => {
    const { user, zones } = get();
    if (!user) return;
    const { PLAYER_COLORS } = require("../constants");
    set((s) => ({
      zones: {
        ...s.zones,
        [h3Index]: {
          h3Index,
          ownerId: user.id,
          ownerName: user.name,
          ownerColor: PLAYER_COLORS[user.colorIndex] ?? "#FF4D00",
          lastDefended: Date.now(),
        },
      },
      user: { ...user, zonesOwned: user.zonesOwned + 1 },
    }));
  },

  // ── Session ──
  session: {
    active: false,
    activityType: "run",
    startedAt: null,
    distanceKm: 0,
    zonesClaimedThisRun: 0,
    coordinates: [],
  },

  startSession: (type) =>
    set({
      session: {
        active: true,
        activityType: type,
        startedAt: Date.now(),
        distanceKm: 0,
        zonesClaimedThisRun: 0,
        coordinates: [],
      },
    }),

  stopSession: () =>
    set((s) => ({
      session: { ...s.session, active: false, startedAt: null },
    })),

  updateSessionDistance: (km) =>
    set((s) => ({ session: { ...s.session, distanceKm: km } })),

  addSessionCoord: (lat, lng) =>
    set((s) => ({
      session: {
        ...s.session,
        coordinates: [...s.session.coordinates, { lat, lng }],
      },
    })),

  // ── Notifications ──
  notifications: [],

  addNotification: (n) =>
    set((s) => ({
      notifications: [
        {
          ...n,
          id: Math.random().toString(36).slice(2),
          timestamp: Date.now(),
          read: false,
        },
        ...s.notifications,
      ],
    })),

  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
}));
