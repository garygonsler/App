# NorthGlow Control

Single-file, dark-theme phone web app (prototype 0.3) that controls permanent LED lights through a WLED controller's JSON API. The app is `northglow.html`.

## Tabs

- **Home** — all-lights power, brightness, zones, favorites, and whites, with a house preview. Patterns go to the checked zones. Each zone's switch turns that zone on or off.
- **Patterns** — search and browse patterns by category: All, Favorites, Everyday, Holidays, Sports, Seasonal, and My patterns.
- **Create** — name a pattern, pick up to 3 colors, choose a motion, and adjust speed and intensity. Try it on the lights, or save it.
- **Schedule** — timers that run on the controller, so they keep working when the phone is off. Set the controller's time zone first in WLED: Config, then Time & Macros. Sending saves the scheduled patterns as presets 200–220 and replaces the controller's timers. The lights flash briefly while it saves.
- **Setup** — controller address and connection, zone names (the segments set up on the controller), demo mode, and reset app data.

## Demo mode

The app starts in demo mode. Changes show in the preview only. Inside claude.ai it stays in demo mode because browsers block it from reaching devices on your home Wi-Fi. Setup includes **Switch to demo mode**.

## Deploy on a WLED controller

From the Setup tab, "Run on real lights":

1. Inside claude.ai this app runs in demo mode. Browsers block it from reaching devices on your home Wi-Fi.
2. Upload `northglow.html` to the controller at `http://ADDRESS/edit`.
3. Open `http://ADDRESS/northglow.html` on any phone or computer on that Wi-Fi. It connects on its own. Add it to your home screen to use it like an app.

When the page is served from the controller over HTTP (and the host is not localhost), it connects to that controller automatically.
