<p align="center">
  <img src="docs/noctify-banner.svg" alt="Noctify Launcher — Moonrise Studio" width="100%" />
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-7796ef?style=flat-square&logo=windows" />
  <img alt="Preview" src="https://img.shields.io/badge/channel-preview-8e91d8?style=flat-square" />
  <img alt="Built with Tauri" src="https://img.shields.io/badge/desktop-Tauri-5788e8?style=flat-square&logo=tauri" />
</p>

<p align="center">
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/releases"><b>Releases</b></a> ·
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/tree/noctify/moonrise-studio"><b>Moonrise source</b></a> ·
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/issues"><b>Feedback</b></a>
</p>

<p align="center"><a href="README.md">Русский</a> · <b>English</b></p>

# Make Minecraft yours.

**Noctify Launcher** is an independent, customization-focused Minecraft launcher derived from the open-source Modrinth App. Moonrise Studio puts the look and feel of your launcher in your hands.

## Moonrise Studio

| | |
| :--- | :--- |
| **Live themes** | Angel, Obsidian and Afterlife presets, with instant preview. |
| **Custom backgrounds** | A starfield, your own image (JPG, PNG, WebP) or muted video (MP4, WebM). |
| **Glass & color** | Accent, panel and text colors; opacity, blur, rounding and dimming. |
| **Motion control** | Toggle decorative animation or pause it when the launcher loses focus. |
| **Gaming-friendly** | Video and decorative animations pause while Minecraft runs. |
| **Portable themes** | Export and import your appearance settings as JSON. |

## Windows preview

**[⬇ Download Noctify Launcher — Moonrise Studio (Windows x64, EXE)](https://github.com/Ynotcrasher/NoctifyLauncher/releases/download/v1.0.0-moonrise-preview/NoctifyLauncher-Moonrise-Windows-x64-Setup.exe)**

[All releases](https://github.com/Ynotcrasher/NoctifyLauncher/releases) · [SHA-256](https://github.com/Ynotcrasher/NoctifyLauncher/releases/download/v1.0.0-moonrise-preview/SHA256SUMS.txt)

The 34 MB unsigned NSIS setup executable is available directly from GitHub Releases. Download and run it without extracting any archive. Repository access is required while this project remains private.

After installation, open the launcher settings and find Moonrise Studio under Display. For the lightest visual setup, use an image background and set blur to zero.

> Preview software: Windows x64 is the currently tested target. A Linux or macOS build has not been verified for this version. Some inherited branding remains and needs review before public distribution.

## For developers

The tested customization work is on [`noctify/moonrise-studio`](https://github.com/Ynotcrasher/NoctifyLauncher/tree/noctify/moonrise-studio). This repository retains the upstream monorepo structure:

- `apps/app-frontend` — desktop UI and Moonrise Studio
- `apps/app` — Tauri desktop application
- `packages/app-lib` — launcher engine

See the [upstream development guide](https://docs.modrinth.com/contributing/theseus/) and the [Windows build workflow](https://github.com/Ynotcrasher/NoctifyLauncher/blob/noctify/moonrise-studio/.github/workflows/noctify-windows-preview.yml).

## Credits & license

Noctify Launcher is maintained by [Ynotcrasher](https://github.com/Ynotcrasher). It is an independent fork, not an official Modrinth product, and is not endorsed by Rinth, Inc.

Thanks to the [Modrinth contributors](https://github.com/modrinth/code) for the original launcher and monorepo. Upstream code and notices remain under their respective package licenses; see [COPYING.md](COPYING.md) and each package's license. Modrinth branding is not licensed for reuse without permission.

<p align="center"><sub>NOCTIFY · MOONRISE STUDIO</sub></p>
