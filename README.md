# Booking Desk

<img src="app/src/assets/icon.svg" alt="Booking Desk icon" width="112">

[English](README.md) · [Russian](app/docs/README.ru.md) · [Spanish](app/docs/README.es.md)

[![CI](https://github.com/julia259/booking-desk/actions/workflows/ci.yml/badge.svg)](https://github.com/julia259/booking-desk/actions/workflows/ci.yml)
![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![HTML / CSS](https://img.shields.io/badge/UI-HTML%20%2F%20CSS-4472C4)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](LICENSE)

Check booking conflicts and export schedules as calendars.

![Booking Desk screenshot](app/docs/images/preview.jpg)

## Features

- **Conflict check per resource.** Two bookings of the same resource may not overlap; back-to-back slots are fine, and different resources never conflict.
- **Schedule editor.** Add, edit and delete bookings, filter by day, undo the last change. Extra CSV columns are kept.
- **Calendar export.** One `bookings.ics` file with UTC times, escaped text and 75-byte line folding. Existing bookings keep their identity (`UID`) between exports.
- **Strict times.** Every time needs an explicit offset (`Z` or `+02:00`); impossible dates such as 30 February are rejected.
- **Private by design.** Everything is processed in the browser. Nothing is uploaded; projects are saved on the device only when you press the button.
- **Russian, English and Spanish**, light and dark themes, installable and usable offline (PWA).

## Quick start

Requires [Node.js](https://nodejs.org/) 22 or newer. No dependencies to install.

Windows: `app\command\Start.cmd`

macOS / Linux: `sh app/command/start.sh`

Then open <http://127.0.0.1:8810/>. In a terminal, press `O` to open it in your default browser and `Ctrl+C` to stop. Set `PORT` to use another port.

The app is static: all paths are relative, so the repository root can also be served by any static host, for example GitHub Pages.

## Input format

CSV with a header row:

```csv
resource,start,end,title
Room A,2026-11-02T09:00:00+01:00,2026-11-02T10:00:00+01:00,Consultation
Room A,2026-11-02T10:00:00+01:00,2026-11-02T10:30:00+01:00,Follow-up
```

Optional columns: `uid` (a stable calendar identifier) and any extra columns, which are preserved when you edit.

## Development

```sh
make test          # or: node --test app/tests/*.test.mjs
make start         # or: node app/server/server.mjs
```

```text
index.html  sw.js  manifest.webmanifest   web entry points (kept in the root for static hosting)
app/command/   Start.cmd, Start.bat, Start.command, start.sh, clean.mjs
app/server/    local server and the "open in browser" helper
app/src/       browser code, styles and icons
app/tests/     tests (node:test)
app/docs/      translations and images
```

<details>
<summary>Maintenance</summary>

```sh
npm run clean --prefix app         # list regenerable junk (node_modules, logs, OS files); deletes nothing
npm run clean:apply --prefix app   # delete it; files tracked by git are never removed
```

Also available as `make clean` and `make clean-apply`. `node app/command/clean.mjs --runtime` additionally treats `runtime/` as junk. Self-contained: no files outside this folder are used.

</details>

## License

[MIT](LICENSE). Author: [d9911](https://github.com/d9911).
