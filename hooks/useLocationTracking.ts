import { useEffect, useRef, useState } from "react";
import * as Location from "expo-location";
import { latLngToCell } from "h3-js";
import { H3_RESOLUTION, ZONE_CONFIG } from "../constants";
import { useStore } from "../store";

export function useLocationTracking() {
  const [currentH3, setCurrentH3] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);

  const session = useStore((s) => s.session);
  const zones = useStore((s) => s.zones);
  const user = useStore((s) => s.user);
  const claimZone = useStore((s) => s.claimZone);
  const addSessionCoord = useStore((s) => s.addSessionCoord);
  const addNotification = useStore((s) => s.addNotification);

  const conquestTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastH3Ref = useRef<string | null>(null);
  const locationSub = useRef<Location.LocationSubscription | null>(null);

  // ── Request permissions ──────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Location permission denied. RuleIt needs location to work.");
        return;
      }
      setHasPermission(true);
    })();
  }, []);

  // ── Start/stop tracking based on session ─────────────────────────────────
  useEffect(() => {
    if (!hasPermission) return;

    if (session.active) {
      startTracking();
    } else {
      stopTracking();
    }

    return () => stopTracking();
  }, [session.active, hasPermission]);

  async function startTracking() {
    locationSub.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 3000,   // update every 3s
        distanceInterval: 5,  // or every 5 meters
      },
      (loc) => {
        const { latitude, longitude } = loc.coords;
        setCoords({ lat: latitude, lng: longitude });
        addSessionCoord(latitude, longitude);

        const h3 = latLngToCell(latitude, longitude, H3_RESOLUTION);
        setCurrentH3(h3);
        handleZoneEntry(h3);
      }
    );
  }

  function stopTracking() {
    locationSub.current?.remove();
    locationSub.current = null;
    clearConquestTimer();
  }

  // ── Zone entry logic ─────────────────────────────────────────────────────
  function handleZoneEntry(h3: string) {
    if (h3 === lastH3Ref.current) return; // still in same cell
    lastH3Ref.current = h3;
    clearConquestTimer();

    const zone = zones[h3];
    const isOwned = zone?.ownerId === user?.id;
    if (isOwned) return; // already mine, nothing to do

    // Start conquest timer
    conquestTimerRef.current = setTimeout(() => {
      claimZone(h3);
      addNotification({
        type: "conquest",
        message: `You conquered a new zone! ⚔️`,
      });
    }, ZONE_CONFIG.conquestDurationMs);
  }

  function clearConquestTimer() {
    if (conquestTimerRef.current) {
      clearTimeout(conquestTimerRef.current);
      conquestTimerRef.current = null;
    }
  }

  return { currentH3, coords, hasPermission, error };
}
