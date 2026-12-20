# AapdaSathi — Disaster Management & Emergency Safety Web App

AapdaSathi ("Your Safety, Our Priority") is a mobile-first disaster preparedness and emergency response web application tailored for India.

## Key Features

- **Emergency SOS & Alerts:** One-tap `I'M IN DANGER` modal with live GPS location sharing (WhatsApp/SMS), fullscreen high-visibility strobe, and direct access to Indian emergency helplines (`112`, `1078`, `1070`, `108`, `101`, `100`, `1091`, `1098`, `1906`, `1077`, `14416`).
- **Safe Places & Interactive Map:** Leaflet + OpenStreetMap view with preset Indian cities, GPS detection, and nearby hospitals, relief shelters, NDRF bases, and fire stations.
- **Ask AapdaSathi AI Assistant:** Built-in offline emergency guidance for earthquakes, floods, fires, cyclones, gas leaks, burns, bleeding, snakebites, and CPR, with speech readout support.
- **Emergency Go-Bag Kit:** Interactive survival checklist persisted to `localStorage`.
- **Disaster Survival Guides:** NDMA-aligned Before, During, After, and Dos & Don'ts protocols.
- **Personal Safety Profile:** Store medical notes, blood group, photo, and emergency contacts locally.

## Project Structure

- `index.html` — Primary React 18 + Tailwind CSS + Leaflet web application
- `js/` — Modular ES service layer (`aiService.js`, `disasterData.js`, `emergencyKitData.js`, `mapService.js`, `profileService.js`, `safetyStatusService.js`, `sosService.js`, `app.js`)
- `css/` — Modular stylesheets (`main.css`, `components.css`, `map.css`, `chat.css`, `sos.css`)
- `vite.config.js` — Vite dev/build configuration
- `START-AAPDASATHI.bat` — Windows quick-launch script

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## License

MIT — see [LICENSE](LICENSE).
