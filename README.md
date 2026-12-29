# Sora · 소라

An interactive weather theme for **Hermes Desktop**. Rain splashes off the pointer and the composer, snow settles until you sweep it away, and daylight moves across twelve illustrated landscapes. The scenery fades behind messages as a conversation starts.

**1.15.0 · Korean UI · Manual install · field journal preview**

**읽기 집중** is an optional reading mode. It suppresses ambient movement while reading and avoids the conversation-column particle copy. Pointer and composer effects, the task signal, and the manual gallery remain separate. See [local QA](qa/benchmark.md) for benchmark scope and limitations.

Korean seasons add local foliage and shore details. Five calendar scenes and three rare encounters are independent of the ordinary chapter progression. The gallery can preview a still without saving anything, and the offline demo plays each chapter. Hover the companion count for its meaning. Sweep slowly to push snow or quickly to scatter it.

**풍경의 기억** adds six animal reunions after the regular trilogy, autumn leaf movement on a dry gust, gradual seasonal foliage changes and fading traces of rain and snow. Restart continuity is off by default. It is available only after choosing a fixed city and explicitly enabling it. Preview the effects without storage in **배경 → 풍경의 기억**.

**날씨 이야기** adds short weather-triggered scenes to all twelve prints, independent of the journal. The existing automatic or city Open-Meteo feed supplies the observations. The first sample is a baseline, never a trigger. Choose a weather title under **배경**, then **장면 재생** for a local preview; in the offline HTML, click **날씨 이야기**. Weather scenes are artistic interpretations, not sightings, forecasts, or transit information.

Use **크게 보기** to expand the same scene within the current window. **조작부 숨기기** leaves a small restore button. Press Esc once to reveal controls and again to return to the original size. No fullscreen permission or extra window is involved.

Open **배경 → 풍경 수첩** to review which of this landscape’s three chapters and which of eight interludes have automatically played to the end. Preview any scene without unlocking it or changing your place. Pause playback or scrub across the story and its ending, then resume. Play all three chapters of the selected print once, jump between acts or change speed (0.5×, 1×, 1.5×, 2×). Seeking and playback speeds are confined to previews; they never alter automatic visits, weather or journal records. Every chapter has its own moving ending: a receding wake, a settling reed or a dolphin diving below the surface. Playback in the gallery includes the same ending. The standalone **여운만** button jumps directly to it. Each sequence releases its existing surfaces on completion or interruption. The standalone HTML is a demonstration, not a view of Desktop storage.

Each of the twelve landscapes has three short visits. Completed visits cycle in order, with a five-minute minimum gap per landscape. A wet shoreline or a patch of snow can linger when precipitation ends in successive live Open-Meteo reports. The manual story trial and standalone HTML do not advance the story. Each confirmed helper in the focused local chat has a scene-specific light, such as a fishing boat, a hanging lantern or a lamp on a bridge. The count by the landscape picker stays numeric when the artwork has to group crowded lights. No three-light cap or fixed 12-second expiry. The offline demo simulates the number with the + and − controls.

A task light follows the current chat in panoramic mode, or each tile independently. The moon and its reflection follow an approximate lunar phase, not predicted moonrise. Open **배경** to audition a time or weather condition without disconnecting live weather. Idle motion slows and rests independently of weather updates. `Sora.html` is an offline illustration with simulated task and lunar controls, not a running agent.

PM10 and PM2.5 are colored independently. The stronger reading sets the landscape haze, from clear to six intensities. This illustrates concentrations, not an observed dust storm or an alert. In the offline preview, press **황사** to cycle through all seven states.

[한국어 설치·사용 안내](newmeta-sora/README.md) · [Privacy and compatibility](SECURITY.md) · [Optional WeatherAPI.com module](sora-weatherapi/README.md)

![Twelve Sora landscapes: lake, pine forest, plum blossom, Seoul, Busan, Manhattan, fields, Dutch windmill, Jeju lighthouse, Gyeonghoeru, Paris and Mount Fuji](docs/gallery.png)

Click **배경** next to the weather card for a gallery of all 12 scenes. It changes the focused profile’s landscape (local or remote), or the pinned panorama if one is in use, without changing weather location or the app theme.

In **배경 변경**, adjust the chat overlay opacity from 0 to 100% (default 0%). Lower values reveal more of the landscape. It saves immediately on this device and leaves empty chats unchanged.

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
