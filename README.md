# RuleIt 🗺️⚔️

> Walk, run, jog — claim territory zones. Conquer your city.

Built with Expo (React Native) · TypeScript · Zustand · React Native Maps · H3 Hexagons

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/ruleit.git
cd ruleit

# 2. Install dependencies
npm install

# 3. Start Expo dev server
npx expo start

# 4. Scan QR with Expo Go app on Android
```

---

## 📁 Project Structure

```
ruleit/
├── app/
│   ├── _layout.tsx          # Root layout (fonts, nav)
│   ├── index.tsx            # Auth redirect
│   ├── (auth)/
│   │   ├── login.tsx        # Login screen
│   │   └── signup.tsx       # Signup screen
│   └── (tabs)/
│       ├── map.tsx          # 🗺️ Conquest map (main screen)
│       ├── leaderboard.tsx  # 🏆 City rankings
│       └── profile.tsx      # 👤 User profile & badges
├── components/              # Shared UI components (add here)
├── constants/
│   └── index.ts             # Colors, H3 config, activity types
├── hooks/
│   └── useLocationTracking.ts  # GPS + zone claim engine
├── store/
│   └── index.ts             # Zustand global state
├── app.json                 # Expo config
└── package.json
```

---

## 🔧 What Needs Your Setup

### 1. Google Maps API Key
In `app.json`, add your key:
```json
"android": {
  "config": {
    "googleMaps": { "apiKey": "YOUR_GOOGLE_MAPS_API_KEY" }
  }
}
```
Get it free at: https://console.cloud.google.com

### 2. Authentication Backend
In `app/(auth)/login.tsx` and `signup.tsx`, replace the mock `setTimeout` with your real auth:
- Firebase Auth (recommended): https://firebase.google.com
- Or Supabase: https://supabase.com

### 3. Zone Data API
In `hooks/useLocationTracking.ts`, the `claimZone` function currently updates local state only.
Connect it to your backend to persist zone ownership across users.

### 4. H3 Zone Polygons on Map
In `app/(tabs)/map.tsx`, the `Polygon` coordinates array is empty.
Use h3-js to convert H3 index to polygon:
```ts
import { cellToBoundary } from "h3-js";
const boundary = cellToBoundary(zone.h3Index).map(([lat, lng]) => ({ latitude: lat, longitude: lng }));
```

---

## 🗺️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | Expo (React Native) |
| Navigation | Expo Router (file-based) |
| Maps | React Native Maps + Google Maps |
| Territory Grid | Uber H3 Hexagons (res=9, ~200m cells) |
| State | Zustand |
| Location | expo-location |
| Notifications | expo-notifications |
| Fonts | Syne + DM Sans + DM Mono |

---

## 📱 Screens

- **Splash** → animated hex logo
- **Login / Signup** → email + Google OAuth
- **Map** → live conquest map, session start/stop
- **Leaderboard** → city rankings with podium
- **Profile** → stats, badges, settings

---

## 🔮 Coming Next

- [ ] Real-time zone updates via WebSockets
- [ ] Zone decay (unclaimed zones expire after 3 days)
- [ ] Clan / squad system
- [ ] Fitband sync (Google Fit, Apple Health)
- [ ] Seasonal conquest events

---

Built with ❤️ using Claude + Antigravity
