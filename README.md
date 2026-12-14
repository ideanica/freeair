# FreeAir

**FreeAir** — a user-friendly air quality (AQI) and personal health monitoring app, built with **Flutter**. The design follows the **Just Breathe** design system from Google Stitch: soft glassmorphism, sky gradients, pill buttons, and a floating bottom navigation bar with a breath orb at the center.

FreeAir helps you know the air quality around you, get health alerts when pollutants rise, and practice guided breathing exercises for calmness.

---

## 📱 Screenshots

Real captures taken from the running app (web build) at a mobile viewport of
`390 × 844` logical pixels, rendered at `3×` DPR (`1170 × 2532` px).

<table>
  <tr>
    <td align="center"><b>Home</b></td>
    <td align="center"><b>Breathe</b></td>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/home.png"><img src="screenshots/home.png" width="230" alt="FreeAir Home screen"></a></td>
    <td align="center"><a href="screenshots/breathe.png"><img src="screenshots/breathe.png" width="230" alt="FreeAir Breathe screen"></a></td>
  </tr>
  <tr>
    <td>AQI hero card with the color-scale bar, latest reading, live temperature, mini stats (PM2.5 · PM10 · Temperature), current health state per condition, and the floating bottom navigation.</td>
    <td>Guided breathing exercises (4–7–8, Box, Pursed) with an animated orb, per-phase countdown, cycle counter, and exercise-mode picker.</td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><b>Statistics</b></td>
    <td align="center"><b>Profile</b></td>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/stats.png"><img src="screenshots/stats.png" width="230" alt="FreeAir Statistics screen"></a></td>
    <td align="center"><a href="screenshots/profile.png"><img src="screenshots/profile.png" width="230" alt="FreeAir Profile screen"></a></td>
  </tr>
  <tr>
    <td>7-day trend bars, best/worst day, weekly at-a-glance metric cards, and distribution and per-condition summaries.</td>
    <td>Identity card, monitored conditions with toggles, BMKG region code, language &amp; theme options, sensor permissions, and threshold calibration.</td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><b>Alerts (History)</b></td>
    <td align="center"><b>Sources &amp; references</b></td>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/history.png"><img src="screenshots/history.png" width="230" alt="FreeAir Alerts screen"></a></td>
    <td align="center"><a href="screenshots/sources.png"><img src="screenshots/sources.png" width="230" alt="FreeAir Sources screen"></a></td>
  </tr>
  <tr>
    <td>Inspection records grouped by date, filter chips, a 50-check summary, and level / highest score per day.</td>
    <td>Every threshold's provenance: clinical guidelines, journals, and instrument standards, with type filters and references flagged for manual checking.</td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><b>Notifications</b></td>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/notifications.png"><img src="screenshots/notifications.png" width="230" alt="FreeAir Notifications screen"></a></td>
  </tr>
  <tr>
    <td>Recent health-monitoring activity delivered as local notifications, with level and score per record.</td>
  </tr>
</table>

> **How these were captured:** the app was built for web (`flutter build web`), served locally, and screenshotted with headless Chrome via Puppeteer at a phone viewport. To refresh them, see [Refreshing the Screenshots](#refreshing-the-screenshots).

---

## 🎯 About FreeAir

FreeAir is designed for users who want to maintain respiratory health against environmental air quality, especially those with respiratory conditions (e.g., chronic bronchitis, allergies).

### Highlights

- **Automatic air monitoring:** Fetches weather and air quality data from the BMKG API, calculates US AQI from PM2.5/PM10 (EPA 2024 breakpoints), and checks every few minutes in the background.
- **Alert & trigger system:** A rule engine evaluates conditions against calibration thresholds and creates alerts when attention is needed.
- **Guided breathing exercises:** 4-7-8, Box breathing, and Pursed-lip breathing with an animated orb (timer only, no sensor required).
- **Health statistics:** 7-day trend, alert level distribution, per-condition score, and weekly metrics stored in a local SQLite database.
- **Customizable profile:** Name, monitored conditions, BMKG region code, language (Indonesian/English), theme (light/dark/system), and Health Connect sensor permissions.
- **Audit trail:** Every threshold comes with provenance (source of the number and confidence level) so it can be verified/audited.
- **Multi-platform:** Android, iOS, Web, Windows, macOS, and Linux from a single Flutter codebase.

---

## 🧩 Key Features per Screen

| Screen | Description |
|--------|-------------|
| **Home** | AQI hero card with status (Good/Moderate/Sensitive/Unhealthy/Hazardous), mini stats PM2.5 · PM10 · Temperature, action suggestion banner when an alert exists, forced weather sync button, and shortcut to breathing exercises. |
| **Alerts (History)** | List of inspection results grouped by date, with filter chips, level, and highest score per day. |
| **Breathe** | Three breathing patterns (4-7-8, Box, Pursed) with an expanding/shrinking orb, per-phase second countdown, and cycle counting. |
| **Statistics** | 7-day bar trend, 4 metric cards (average score, total cycles, active days, needs attention), alert level distribution, and per-condition summary. |
| **Profile** | Username, monitored conditions, BMKG region code, language & theme, Health Connect sensor permissions, and threshold calibration with provenance. |
| **Sources** | Reference assumptions per threshold (EPA, WHO, ASHRAE, Health Connect baseline) with confidence tiers and medical disclaimer. |
| **Notifications** | History of health alert notifications delivered via `flutter_local_notifications`. |

---

## 🛠️ Technology & Key Dependencies

- **Flutter SDK** (Dart 3.13.5+) — cross-platform UI framework
- **Plus Jakarta Sans** (variable font, bundled offline) — Just Breathe typography
- **http** — BMKG API calls (weather & air quality)
- **health_connector** — reads Health Connect data (heart rate, SpO2, sleep, activity)
- **shared_preferences** — profile & threshold storage
- **flutter_local_notifications + timezone** — alert notification scheduling
- **sqflite + path** — local database for alert history & samples (Android)
- **intl + flutter_localizations** — date formatting and Indonesian/English locale support
- **url_launcher** — opens source reference links

See the full list in [`pubspec.yaml`](pubspec.yaml).

---

## 📂 Project Structure

```
freeair/
├── README.md
├── pubspec.yaml
├── analysis_options.yaml
├── assets/
│   ├── rule_config.json          # rule configuration & default thresholds
│   └── fonts/
│       └── PlusJakartaSans-Variable.ttf
├── screenshots/                  # real app screenshots (1170 × 2532)
├── lib/
│   ├── main.dart                 # entry point, service initialization & routes
│   ├── screens/
│   │   ├── home_screen.dart      # Home: AQI, mini stats, alert banner, breathe
│   │   ├── history_screen.dart   # Inspection history by date
│   │   ├── breathe_screen.dart   # Guided breathing exercises (orb animation)
│   │   ├── stats_screen.dart     # 7-day statistics & distribution
│   │   ├── profile_screen.dart   # Profile, sensor permissions, threshold calibration
│   │   ├── sources_screen.dart   # Data source references
│   │   └── notifications_screen.dart  # Alert notification history
│   ├── widgets/jb.dart           # Just Breathe design components (card, pill, chip, orb)
│   ├── services/
│   │   ├── alert_orchestrator.dart   # check cycle & alert orchestration
│   │   ├── rule_engine.dart          # condition evaluation against thresholds
│   │   ├── rule_config.dart          # loads rule configuration
│   │   ├── health_services.dart      # Health Connect / sensor access
│   │   ├── database_helpers.dart     # SQLite history access
│   │   └── notification_services.dart# local notifications
│   ├── models/                   # data models (AirQuality, ConditionResult, HealthProfile, etc.)
│   └── l10n/                     # Indonesian & English localization
├── android/, ios/, web/, windows/, macos/, linux/  # native platform projects
└── test/                         # widget & unit tests
```

Main navigation uses `RootShell` with `IndexedStack`: Home → History → Breathe (center tab with orb) → Statistics → Profile. Additional screens (Sources, Notifications, calibration detail) are opened via named routes.

---

## 🚀 Getting Started

### Prerequisites

Make sure Flutter is installed and detected:

```bash
flutter doctor
```

If not installed, follow the official guide: https://docs.flutter.dev/get-started/install

### Running in development

```bash
# 1. Enter the project folder
cd freeair

# 2. Download dependencies
flutter pub get

# 3. Run on connected emulator/simulator/device/browser
flutter run
```

The app will run the first check cycle when it appears, then continue periodically according to the configured interval (`CYCLE_INTERVAL_MINUTES`).

### Select target device

```bash
flutter run -d android      # Android emulator/device
flutter run -d ios          # iOS simulator (macOS only)
flutter run -d web          # browser
flutter run -d windows      # desktop Windows
flutter run -d linux        # desktop Linux
flutter run -d macos        # desktop macOS
```

---

## 📦 Release Build

### Android (APK / App Bundle)

```bash
flutter build apk --release         # APK
flutter build appbundle --release   # AAB for Google Play
```

Output is in `build/app/outputs/`.

### iOS

```bash
flutter build ios --release
```

Open `ios/Runner.xcworkspace` in Xcode to archive and upload to TestFlight/App Store.

### Web

```bash
flutter build web --release
```

Static output is in `build/web`, ready to host (Firebase Hosting, Vercel, GitHub Pages, etc.).

### Desktop (Windows / macOS / Linux)

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Make sure the respective desktop toolchain is enabled (`flutter config --enable-windows-desktop`, etc.).

---

## ⚙️ Configuration

### BMKG Region Code

Weather data is fetched from the BMKG API based on region code. Enter the region code (e.g., `500115` for Jakarta) in **Profile → BMKG Region Code**.

### Sensor Permissions (Health Connect)

In **Profile → Sensor Permissions**, the app requests permission to read physiological data (heart rate, SpO2, sleep, steps, activity) via `health_connector`. This permission is optional — the main AQI still works from the BMKG API without sensor permission.

### Rule & Threshold Configuration

The file [`assets/rule_config.json`](assets/rule_config.json) stores default rules, per-condition thresholds, and confidence tiers. Threshold calibration is shown on the **Profile** screen with provenance (source of the number and confidence level) so it can be audited.

---

## 🖼️ Refreshing the Screenshots

The images in `screenshots/` were captured from the web build and are named:

```
home.png  breathe.png  stats.png  profile.png  history.png  sources.png  notifications.png
```

### Option A — From a real device or emulator (recommended for release)

1. Run the app on a phone-sized emulator or physical device.
2. Open each screen: Home, Breathe, Statistics, Profile, Alerts, Sources & references, Notifications.
3. Capture the screen and save it as the matching PNG name above (phone portrait, ideally ~`1170 × 2532`).
4. Overwrite the existing files and commit.

> Sources and Notifications can be opened directly on web with `/#/sources` and `/#/notifications`.

### Option B — Automated capture from the web build

The helper script [`tools/capture_web_screenshots.js`](tools/capture_web_screenshots.js)
drives headless Chrome through Puppeteer and writes all seven screens:

```bash
# 1. Build and serve the web app
flutter build web --release
(cd build/web && python3 -m http.server 8099 --bind 127.0.0.1) &

# 2. Install the automation helper (once)
(cd tools && npm init -y && npm install puppeteer-core)

# 3. Capture
CDP_CHROME=/usr/bin/google-chrome node tools/capture_web_screenshots.js
```

The script uses a `390 × 844` viewport at `3×` DPR by default; override with
`VW`, `VH`, `DSF`, `BASE_URL`, or `OUT_DIR` environment variables.

---

## 🤝 Contributing

This is a personal project, but suggestions and bug reports are welcome. To contribute:

1. Fork this repository.
2. Create a feature branch (`git checkout -b feature/feature-name`).
3. Commit your changes (`git commit -m "Add: short description"`).
4. Push to the branch (`git push origin feature/feature-name`).
5. Open a Pull Request.

Make sure the code passes static analysis before opening a pull request:

```bash
flutter analyze
flutter test
```

---

## 📄 License

Personal project. Not for commercial redistribution without permission.

---

Built with ❤️ and Flutter · Design follows **Just Breathe** (Google Stitch)
