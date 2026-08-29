# YouTube PiP Custom Menu

A tiny Chrome extension (Manifest V3) that adds a **Picture-in-Picture** entry to
YouTube's own right-click menu on the video player.

YouTube's context menu has no PiP option, and the browser's native PiP item only
appears after right-clicking *twice* to get past YouTube's custom menu. This
extension puts a PiP button directly in YouTube's menu, styled to match the
existing items.

## How it works

`content.js` listens for `contextmenu` events on YouTube pages. When YouTube
renders its custom player menu (`.ytp-contextmenu`), the script prepends a
`ytp-menuitem` labelled "Picture-in-Picture". Clicking it calls
`video.requestPictureInPicture()` on the page's `<video>` element and hides the
menu.

There is no background script, no storage, and no network access. The only
host permission is `*://*.youtube.com/*`.

## Install (unpacked)

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome (or any Chromium-based browser).
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the repository folder.
5. Open any YouTube video and right-click the player.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (MV3) |
| `content.js` | Injects the PiP menu item |

## Limitations

- Relies on YouTube's internal class names (`ytp-contextmenu`, `ytp-panel-menu`,
  `ytp-menuitem`). If YouTube changes its player markup the item may stop
  appearing until the selectors are updated.
- The menu item is injected after a short delay (50 ms) because YouTube builds
  the menu asynchronously after the right-click event.

## License

MIT — see [LICENSE](LICENSE).
