# FB News Feed Blocker

Block the Facebook News Feed so you can use Facebook without endless scrolling.

## Features

- **Block News Feed** — replaces the feed with a calm notice and a one-click “Show feed this time” button.
- **Hide Stories** (optional) — removes the Stories tray above the feed.
- **Hide right-rail ads** (optional) — clears the Sponsored column.
- **Popup controls** — toggle every feature instantly, no page reload needed.
- **61 languages** — popup, notices and daily quotes translate automatically to your browser language.
- **Calm quotes** — a gentle reminder each day instead of the feed.

## Install (developer mode)

1. Clone/download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Open <https://www.facebook.com/> — the feed is blocked.

For Firefox, use the Firefox package (manifest includes a `browser_specific_settings.gecko` id).

## Privacy

- Runs **only** on `facebook.com` / `www.facebook.com`.
- **No account, no data collection, no tracking.**
- Settings are stored locally in your browser via the `storage` permission.
- No background service, no remote code.

See the website Privacy Policy for details.

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Save your on/off preferences locally |
| Host access `facebook.com`, `www.facebook.com` | Run the content script only on Facebook |

## Disclaimer

FB News Feed Blocker is an unofficial, independent extension. It is not affiliated with, endorsed, sponsored, or officially approved by Meta Platforms, Inc. or Facebook. All trademarks belong to their respective owners.

## License

MIT — see `LICENSE`.
