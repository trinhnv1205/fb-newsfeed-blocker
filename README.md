# FB News Feed Blocker

<p align="center">
  <img src="icons/icon-128.png" width="112" height="112" alt="FB News Feed Blocker icon">
</p>

<p align="center"><b>Get Facebook back — without the feed.</b></p>

<p align="center">
  <a href="https://fb-newsfeed-blocker.vercel.app/">Website</a> ·
  <a href="https://github.com/trinhnv1205/fb-newsfeed-blocker/blob/main/website/privacy.html">Privacy Policy</a> ·
  <a href="https://github.com/trinhnv1205/fb-newsfeed-blocker/blob/main/website/terms.html">Terms of Use</a>
</p>

Block the Facebook News Feed so you can use Facebook without endless scrolling. FB News Feed Blocker hides the News Feed on facebook.com so you can check messages, notifications, groups and pages without sponsored posts and algorithmic distractions. Instead of the feed you get a calm notice — with a one-click **“Show feed this time”** button for when you really need it.

## Screenshots

![Blocked feed with a calm notice on facebook.com](images/screenshot-1-hero.png)

![Before and after: infinite scrolling replaced by an empty, calm feed](images/screenshot-2-before-after.png)

![Extension popup with toggle controls](images/screenshot-3-popup-controls.png)

![Private by design: no data collection, runs only on facebook.com](images/screenshot-4-privacy.png)

![Notices in English, Vietnamese and Spanish — 61 languages built in](images/screenshot-5-languages.png)

## Features

- **Block News Feed** — replaces the feed with a calm notice and a one-click “Show feed this time” button.
- **Hide Stories** (optional) — removes the Stories tray above the feed.
- **Hide right-rail ads** (optional) — clears the Sponsored column.
- **Popup controls** — toggle every feature instantly, no page reload needed.
- **61 languages** — popup, notices and daily quotes translate automatically to your browser language (including English, Tiếng Việt, Español, Français, Deutsch, Italiano, Português, Русский, Українська, 日本語, 한국어, 中文, العربية, हिन्दी and more).
- **Calm quotes** — a gentle reminder each day instead of the feed.

## Install

### Chrome (developer mode)

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Open <https://www.facebook.com/> — the feed is blocked.

### Firefox

The manifest includes `browser_specific_settings.gecko`, so the same folder can be loaded in Firefox for testing:

1. Clone or download this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…** and select `manifest.json`.

## Privacy

- Runs **only** on `facebook.com` / `www.facebook.com`.
- **No account, no data collection, no tracking.**
- Settings are stored locally in your browser via the `storage` permission.
- No background service, no remote code.
- Declares `data_collection_permissions: required ["none"]` (Chrome + Firefox).

Full policy: <https://github.com/trinhnv1205/fb-newsfeed-blocker/blob/main/website/privacy.html>

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Save your on/off preferences locally |
| Host access `facebook.com`, `www.facebook.com` | Run the content script only on Facebook |

## Development

Project structure:

```
manifest.json   Extension manifest (MV3, default_locale en, 61 locales)
content.js      Content script: finds and hides the feed/Stories/ads on facebook.com
content.css     Injected styles for hidden items and the notice card
popup.html/js   Toolbar popup with the on/off toggles
_locales/       messages.json for 61 languages
icons/          Extension icons (16/32/48/128)
images/         README/store screenshots
website/        Website source (landing page, Privacy Policy, Terms of Use)
```

There is **no build step**: the extension zip is created directly from these source files (for Firefox, `minimum_chrome_version` is dropped when packaging). The content script anchors on the screen-reader heading of the feed column instead of Facebook's hashed CSS classes, and re-applies itself via a `MutationObserver` so it survives Facebook's re-renders.

## Website

<https://fb-newsfeed-blocker.vercel.app/> — landing page, screenshots, [Privacy Policy](https://github.com/trinhnv1205/fb-newsfeed-blocker/blob/main/website/privacy.html) and [Terms of Use](https://github.com/trinhnv1205/fb-newsfeed-blocker/blob/main/website/terms.html). Source is in [`website/`](website/).

## Disclaimer

FB News Feed Blocker is an unofficial, independent extension. It is not affiliated with, endorsed, sponsored, or officially approved by Meta Platforms, Inc. or Facebook. All trademarks belong to their respective owners.

## License

MIT — see [`LICENSE`](LICENSE).
