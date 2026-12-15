# Project name

> One sentence that explains the experience.

<!--
HOW TO USE THIS TEMPLATE (delete this block when you start)

1. Fill in every section of this README as the project grows. It is part of the Final Output (10%).
2. Your web lives in /web, your Arduino sketch in /arduino, your documents in /docs, photos and video in /media.
3. Keep the event list below up to date: it is the contract between the digital and the tangible branch.
4. Turn on GitHub Pages: Settings → Pages → Source: "GitHub Actions". The workflow in .github/workflows publishes /web.
5. Guide: Digital + Tangible guide on the course site.
-->

**Live web:** https://USER.github.io/REPO/
**Video:** [media/video.mp4](media/video.mp4) or link
**Figma:** link

## Team

| Name | Role | Main contributions |
| --- | --- | --- |
|  | Digital lead |  |
|  | Tangible lead |  |
|  |  |  |
|  |  |  |

## Concept

- **User and context:** who uses it, where, for how long.
- **The interaction loop:** what the body does → what the object senses → what the screen shows → what the object answers.
- **Why it is hybrid:** what breaks without the screen, and what breaks without the object.

Full concept document: [docs/concept.pdf](docs/concept.pdf)

## States

| State | What the screen shows | What the object does |
| --- | --- | --- |
| `idle` |  |  |
| `play` |  |  |
| `end` |  |  |
| disconnected |  | — |

## Event list

Who owns the state: **web** / **Arduino** (choose one).

| Event | Direction | Value | When | Effect |
| --- | --- | --- | --- | --- |
| `hello` | web → Arduino | `0` | After connecting | Arduino answers with its current values |
| `state` | web → Arduino | `"idle"`, `"play"`, `"end"` | When the state changes | Object switches mode |
| `sensor` | Arduino → web | 0–100 | When it changes by 2 or more | Example: circle grows |
| `debug` | Arduino → web | text | While testing | Printed in the browser console |

## Hardware

| Component | Quantity | Pin | Notes |
| --- | --- | --- | --- |
| Arduino Uno / MKR WiFi 1010 | 1 | — |  |
|  |  |  |  |

Wiring diagram: [docs/wiring/](docs/wiring/)
Power: USB only / external supply (voltage, current).

## How to run it

1. Install the Arduino libraries: *Simple Web Serial* (and its dependency *Arduino_JSON*), plus: …
2. Upload `arduino/hybrid-project/hybrid-project.ino` to the board. Close the Serial Monitor.
3. Open the live web (or `web/index.html` with Live Server) in **Chrome or Edge** on a laptop.
4. Click **Connect** and choose the board's port. Baud rate: `57600`.
5. No board? Press the keys listed in `web/js/main.js` (simulation mode).

## Reused work

What we reused from our Module 1 and Module 2 projects, or from other sources.

## Use of AI

| Tool | What we used it for | What we changed from its output |
| --- | --- | --- |
|  |  |  |

## Credits

Images, sounds, fonts, libraries and code from others, with links and licences.
