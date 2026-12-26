<p align="center">
  <img src="https://opengraph.githubassets.com/b94b7dd155836337e13f1ffb826e710cdd35919dfdfb89ec9fddcb25bfedc23f/protungtq/imessenger/releases/tag/" width="128" alt="VN Mess">
</p>

<h1 align="center">VN Mess</h1>

> **VN Mess** — a personal rebrand of [fMess](https://github.com/toanbku/fmess) by Toan Ho (MIT). Same code, new name and icon; updates point at this repository instead of the original.


<p align="center">
  <b>Messenger, back on your desktop.</b><br>
  A small, native app for your chats on macOS, Windows and Linux.
</p>

<p align="center">
  <a href="https://game8.info">Website</a> ·
  <a href="https://github.com/protungtq/imessenger/releases/latest">Download</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="https://github.com/protungtq/imessenger/releases/latest"><img src="https://img.shields.io/github/v/release/protungtq/imessenger?label=release" alt="Latest release"></a>
  <a href="https://github.com/protungtq/imessenger/actions/workflows/ci.yml"><img src="https://github.com/protungtq/imessenger/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/protungtq/imessenger" alt="MIT license"></a>
</p>


Meta shut down the Messenger desktop apps in December 2025 and messenger.com in
April 2026; chats on the web now live at facebook.com/messages. VN Mess gives them
a window of their own again and makes it feel like the old app.

## Features

- **Real notifications.** Sender photos, group names and quick reply right in
  the banner (macOS). Reading a chat clears its notifications.
- **Voice and video calls**, end-to-end encrypted chats included on macOS.
- **Just your chats.** No feed, no reels, no top bar; the window buttons float
  over the page like the old app.
- **Block Typing.** Nobody sees "typing…" while you draft.
- **Messenger's settings in one place.** Sounds, Do Not Disturb, dark mode and
  active status next to VN Mess's own, synced with your phone.
- **Themes.** Messenger's own look, or Zalo, WhatsApp, Teams and Google Chat looks, each in light
  and dark. Add your own from a CSS file.
- **Keyboard first.** Shortcuts below; opening a chat puts the cursor in its message box.
- **Zoomable photos.** Pinch or double-click in the photo viewer.
- **Always there.** Unread badge on the Dock or taskbar, a tray icon, keeps running
  when the window is closed.
- **Clean links.** Links in chats open in your browser without Facebook's
  redirect and tracking tags.
- **Updates itself.** VN Mess checks GitHub for new versions and installs them
  when you say so.
- **Small.** A few MB, because it uses the system webview instead of bundling Chromium.

## Install

Download the build for your system from the
[latest release](https://github.com/protungtq/imessenger/releases/latest).

| System | Download |
|---|---|
| macOS 12+, Apple silicon (M1 and later) | [iMessenger-mac-apple-silicon.dmg](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-mac-apple-silicon.dmg) |
| macOS 12+, Intel | [iMessenger-mac-intel.dmg](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-mac-intel.dmg) |
| Windows 10 and 11 | [iMessenger-windows-setup.exe](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-windows-setup.exe) |
| Linux | [AppImage](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-linux.AppImage) · [.deb](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-linux.deb) · [.rpm](https://github.com/protungtq/imessenger/releases/latest/download/iMessenger-linux.rpm) |

On a Mac you can also use Homebrew: `brew install --cask toanbku/tap/imessenger`.

The Mac app is signed and notarized by Apple, so it opens like any other app.

If Windows says it protected your PC, click **More info**, then **Run anyway**:
VN Mess isn't code-signed for Windows yet, so SmartScreen doesn't know it.

If VN Mess says it can't find the WebView2 Runtime, install it from [Microsoft's WebView2 page](https://developer.microsoft.com/microsoft-edge/webview2) (Evergreen): Windows 10 and 11 include it, but some trimmed-down builds remove it.

## Keyboard shortcuts

On Windows and Linux, use Ctrl instead of ⌘.

| Shortcut | Action |
|---|---|
| `⌘K` | Search chats |
| `⌘N` | New message |
| `⌘1` … `⌘9` | Open the 1st … 9th chat |
| `⌘⇧]` / `⌘⇧[`, `⌃Tab` / `⌃⇧Tab` | Next / previous chat |
| `⌘⇧H` | Back to the chat list |
| `⌘+` / `⌘−` / `⌘0` | Zoom in / out / actual size |
| `⌘,` | Settings |
| `⌘/` | Show these shortcuts |

## Compared with other apps

Checked on November 1, 2026: each project's GitHub page, its latest Mac download (Apple silicon) and macOS's own signature check.

| | VN Mess | [Messenger Next](https://github.com/rozsazoltan/messenger) | [Caprine](https://github.com/sindresorhus/caprine) | [Ferdium](https://github.com/ferdium/ferdium-app) | A browser tab |
|---|---|---|---|---|---|
| Made for | Messenger | Messenger | Messenger | Many services in one app | All of Facebook, feed included |
| Source code | Open (MIT) | Closed | Open (MIT) | Open (Apache 2.0) | – |
| Mac download | 5.4 MB | 9.6 MB | 98 MB | 160 MB | – |
| Built on | System webview (Tauri) | System webview (Tauri) | Electron | Electron | Your browser |
| Mac app signed | Yes, notarized | No | Yes | Yes, notarized | – |
| Latest release | November 2026 | September 2026 | January 2026, before messenger.com closed | September 2026 | – |

Why the source matters: a Messenger app holds your Facebook login and sees every message. VN Mess's code is public, so anyone can check what it does with them and build it themselves; a closed-source app has to be taken on its developer's word.

## Privacy

VN Mess shows facebook.com/messages in your system's own webview. You sign in on
Facebook's page; VN Mess never sees your password, has no server and sends no
analytics. The page can ask VN Mess for only a handful of things, like showing a
notification (`src-tauri/capabilities/messenger-web.json`); it can't read your
files or run programs. The [privacy policy](https://fmess.app/privacy) says what goes to
whom, what stays on your computer and how to delete it.

## Make a theme

A theme is one CSS file: add it in **Settings › Theme › Add…**. Start from
[`themes/starter/starter.css`](themes/starter/starter.css) for your own colours, or let a
coding agent copy another app's look with the skill in
[`.claude/skills/imessenger-theme`](.claude/skills/imessenger-theme/SKILL.md): screenshots of that app
are enough. [`themes/README.md`](themes/README.md) has the details and how to send a theme
in for everyone.

## Build from source

You need Rust (stable), Node.js and the
[Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```sh
npm install
npm run tauri dev       # run with live logs
npm run tauri build     # .app/.dmg, .msi/.exe, .deb/.rpm/.AppImage
```

Run the tests with `cargo test` in `src-tauri/`.

Sender photos and quick reply in macOS notifications need a signed build with
the Communication Notifications entitlement: put the provisioning profile in
`src-tauri/signing/` and build with `--config src-tauri/tauri.signed.conf.json`.
Other builds show plain notifications.

## Releasing

1. Bump the version in `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and `package.json`.
2. Push a tag such as `v1.1.0`. The [Release workflow](.github/workflows/release.yml)
   builds every platform into a draft release from `RELEASE_NOTES.md`.
3. Publish the draft. Users download the new build from the Releases page.

## How it works

The window loads facebook.com/messages directly. VN Mess adds one script to the
page (`src-tauri/src/inject/`, joined into one script at build time) that restyles it through Facebook's own CSS
variables, adds the shortcuts and settings, and hands notifications to the
operating system. Calls in encrypted chats use Facebook's own WebKit path,
which Facebook keeps behind a flag; VN Mess turns it on (Settings → Calls).

## Known limitations

- Facebook changes its web app often; an update on their side can break something
  until VN Mess catches up.
- On Linux, calls depend on WebKitGTK's WebRTC support.
- On Linux, videos in chats need FFmpeg's codecs for GStreamer: `gstreamer1.0-libav` on
  Debian and Ubuntu (`apt install ./VN Mess-linux.deb` brings it along).
- On Windows and Linux, the webview may throttle a hidden window.

## Credits

Made with ♥ by [Toan Ho](https://github.com/toanbku).

VN Mess is not affiliated with, endorsed by or sponsored by Meta Platforms, Inc.
Messenger and Facebook are trademarks of Meta Platforms, Inc.

## License

[MIT](LICENSE)
