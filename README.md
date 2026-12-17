# Sora · 소라

An interactive weather theme for **Hermes Desktop**. Rain splashes off the pointer and the composer, snow settles until you sweep it away, and daylight moves across twelve illustrated landscapes. The scenery fades behind messages as a conversation starts.

**1.5.3 · Korean UI · Windows Desktop 1.0.4 · Manual install**

[한국어 설치·사용 안내](newmeta-sora/README.md) · [Privacy and compatibility](SECURITY.md) · [Optional WeatherAPI.com module](sora-weatherapi/README.md)

![Twelve Sora landscapes: lake, pine forest, plum blossom, Seoul, Busan, Manhattan, fields, Dutch windmill, Jeju lighthouse, Gyeonghoeru, Paris and Mount Fuji](docs/gallery.png)

Click **배경** next to the weather card for a gallery of all 12 scenes. It changes the focused profile’s landscape (local or remote), or the pinned panorama if one is in use, without changing weather location or the app theme.

## Split backgrounds

[Download the offline split-screen comparison](https://github.com/metamindedu/hermes-sora/raw/refs/heads/main/Sora-Split.html) and move the divider to compare both modes.

**통합 배경** (default) spans the visible chat tiles with a single landscape and landmark. **세션별 배경** repeats the full print in each tile. Under **배경 및 분할 화면**, follow the focused profile or pin one panorama; animation and interaction have separate controls. Layout preferences are device-local. No change to location or weather access.

**풍경 연쇄 효과** (landmark responses, on by default) adds brief local effects to direct gestures in all twelve prints. Drag the boat or lotus for a wake, turn the windmill to scatter petals, sweep snow off Fuji, or click the Jeju lantern to signal the sailboat. No additional idle loop. Disable this independently of the original controls. No extra permissions, assets or network requests.

## Try it without sending location data

Download [Sora.html](https://github.com/metamindedu/hermes-sora/raw/refs/heads/main/Sora.html) and open the saved file locally. This standalone demo uses simulated conditions or your manual input, not live weather. Left-click open water, sky or trees for a brief effect. Drag the rotating sails, move the lake boat, brush the snow off Mount Fuji or click the cabin to turn its lights off. Rain and settled snow still follow the pointer. The focused scene animates one local detail; use **풍경 반응 끄기** to stop it without changing weather. Try **비** (rain), **눈** (snow), **황사** (haze) or use the time slider. The gallery button is **풍경 모아보기**.

## Install on Windows

**Before selecting a theme:** Sora uses IP-based city estimation by default. Selecting it can immediately contact GeoJS and send rounded coordinates to Open-Meteo. No GPS or API key is required. This is designed for personal, non-commercial use. See [data flows and provider terms](SECURITY.md). For no network access from the start, use the offline demo instead.

1. Download the repository from **Code → Download ZIP** and extract it. Do **not** install the entire repository as a plugin. Locate [`newmeta-sora/desktop/plugin.js`](newmeta-sora/desktop/plugin.js).
2. Create `newmeta-sora` under the app-wide `$HERMES_HOME/desktop-plugins/` and put **only `plugin.js`** inside it. Default Windows destination: `%LOCALAPPDATA%\hermes\desktop-plugins\newmeta-sora\plugin.js`. Do not overwrite a managed or locally customized installation.
3. Go to **Hermes Market / Capabilities → Plugins → Installed**, enable **소라 · 호수 (IP 날씨 자동)**, then select a Sora theme in **Settings → Appearance**. The three palettes are 호수 (lake), 솔숲 (pine) and 자두빛 (plum).
4. Open **소라: 날씨 연결 및 효과 설정** in the command palette. **프로필별 풍경** selects artwork for the focused profile when Desktop can identify its connection and profile. **선택 지역 연결** uses a preset city instead of GeoJS. **연결 해제** stops subsequent online updates. **움직임 정지** stops motion, not network requests.

The weather source is shared across Sora windows on this device. Scene overrides are stored on this device by connection and profile, including for Hermes Cloud; they are not synced to the gateway or other computers. A split view uses the focused profile. To remove Sora, disconnect weather, restore the previous appearance, disable the plugin, then remove only the manual plugin folder you created.

## What's in the repository

- [`newmeta-sora/`](newmeta-sora/) — prebuilt Desktop plugin and Korean guide. No Python module needed for the default weather feed.
- [`src/`](src/) — original Canvas artwork, weather and input handling, preview template, build script and tests.
- [`sora-weatherapi/`](sora-weatherapi/) — **optional**, separate Python module v1.2.0 for a local `default` gateway. It is not installed by the Desktop steps. Read the module guide before enabling it. No key is included.

To rebuild locally, run from the repository root with Python 3.10+ and a current Node.js (tested with Node 26). No package installation is needed for these commands.

```sh
python -B src/pack.py
node --check newmeta-sora/desktop/plugin.js
node --test src/*-test.mjs
```

The build produces `Sora.html`, `Sora-Split.html`, `Sora-Desktop.zip` for manual extraction and a separate `Sora-WeatherAPI.zip`. These local build ZIPs are not GitHub's repository ZIP.

This independent community project is not an official catalog listing. The current build relies on some Desktop layout details outside the public SDK. See [compatibility notes](SECURITY.md) before using it on another version.
