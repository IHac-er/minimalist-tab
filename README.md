<h1 align="center">Minimalist Tab</h1>

<p align="center">
    <img src="assets/logo.png" alt="Minimalist Tab" width="240">
</p>

<p align="center">
    A lightweight, clutter-free new tab extension.
</p>

<p align="center">
    <img src="https://img.shields.io/badge/version-1.0.0-black" alt="Version">
    <img src="https://img.shields.io/badge/package-9.79%20KiB-brightgreen" alt="Package Size">
    <img src="https://img.shields.io/badge/dependencies-0-brightgreen" alt="Dependencies">
    <img src="https://img.shields.io/badge/permissions-none-brightgreen" alt="Permissions">
    <img src="https://img.shields.io/badge/manifest-V3-blue" alt="Manifest V3">
    <img src="https://img.shields.io/badge/browser-Microsoft%20Edge-blue" alt="Microsoft Edge">
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="License">
</p>

## Overview

Minimalist Tab replaces your browser's default new tab page with a clean, customizable background.

No news feeds, advertisements, search widgets, shortcuts, clocks or unnecessary distractions. Simply choose your favorite wallpaper or enjoy a completely blank new tab that adapts to your browser's preferred light or dark appearance.

Built with simplicity, performance and privacy in mind, Minimalist Tab uses only native browser technologies and requires no external dependencies, additional permissions or background processes.

## Features

- **Distraction-free:** A clean new tab with nothing but your chosen wallpaper.
- **Lightweight:** A complete compressed distribution package of just 9.79 KiB, including icons and license.
- **Custom wallpaper:** Choose, replace or remove a wallpaper through a simple extension popup.
- **Adaptive appearance:** Automatically supports light and dark color schemes.
- **Persistent storage:** Your wallpaper remains available across browser sessions.
- **Original image quality:** No image compression, resizing or modification.
- **Automatic refresh:** Updates the active new tab when its wallpaper changes without refreshing unrelated tabs.
- **Completely offline:** No internet connection required.
- **Privacy-focused:** No tracking, analytics, telemetry or data collection.
- **No additional permissions:** No access to browsing history, website content or personal information.
- **Dependency-free:** Built entirely with HTML, CSS, vanilla JavaScript and native browser APIs.

## Screenshots

### Custom Wallpaper

![Custom Wallpaper](assets/screenshots/wallpaper.png)

### Blank New Tab

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Light Mode](assets/screenshots/blank-light.png) | ![Dark Mode](assets/screenshots/blank-dark.png) |

### Wallpaper Management

| Wallpaper Selected | No Wallpaper Selected |
| :---: | :---: |
| ![Wallpaper Selected](assets/screenshots/popup-wallpaper.png) | ![No Wallpaper Selected](assets/screenshots/popup-blank.png) |

## Performance

Minimalist Tab is designed to minimize unnecessary resource consumption without compromising usability.

### Extension Size

| Component               |         Size |
| ----------------------- | -----------: |
| Source code             |     8.72 KiB |
| Extension icons         |     5.00 KiB |
| License                 |     1.02 KiB |
| Total uncompressed size |    14.74 KiB |
| Compressed ZIP package  | **9.79 KiB** |

The complete extension consists of six source files and four PNG icons and one license. All source code is readable and unminified.

### Memory and CPU Consumption

Preliminary measurements obtained using Microsoft Edge's built-in Browser Task Manager:

| Metric                    | Default Edge New Tab | Minimalist Tab (Wallpaper) | Minimalist Tab (Blank) |
| ------------------------- | -------------------: | -------------------------: | ---------------------: |
| Memory footprint          |           112.51 MiB |                  27.89 MiB |              21.51 MiB |
| JavaScript memory         |            54.50 MiB |                   2.00 MiB |               2.00 MiB |
| Live JavaScript memory    |            23.78 MiB |                    990 KiB |                603 KiB |
| Observed idle CPU usage   |                 0.0% |                       0.0% |                   0.0% |
| Observed network activity |                    0 |                          0 |                      0 |

Compared with the default Edge new tab page with a wallpaper, Minimalist Tab demonstrated approximately:

- **81% lower memory footprint.**
- **97% lower JavaScript memory consumption.**
- **97.5% lower live JavaScript memory consumption.**

> These results represent individual observations from a Windows 11 system running Microsoft Edge, not averages from repeated controlled benchmarks. Actual resource consumption may vary depending on browser version, hardware, wallpaper resolution, image caching, garbage collection and other factors. JavaScript memory is not equivalent to total extension memory. The compressed package size refers to the locally generated ZIP distribution, not the final store-distributed package.


## Installation

### Microsoft Edge Add-ons (Recommended)

[![Get it for Microsoft Edge](https://img.shields.io/badge/Get%20it%20for-Microsoft%20Edge-0078D4)]([STORE_URL](https://microsoftedge.microsoft.com/addons/detail/minimalist-tab/fagkpmcdgcdmbkgfmcojkdjfcfkclnli))

1. Visit the official Microsoft Edge Add-ons listing.
2. Click **Get** and confirm the installation.
3. Open `edge://extensions/`.
4. Enable Minimalist Tab if it has been automatically disabled.
5. Open a new tab and confirm the change if prompted.

> [!NOTE]
> Microsoft Edge may automatically disable extensions that replace
> the default new tab page as part of its built-in browser settings
> protection. This is expected browser behavior.
>
> Simply enable Minimalist Tab from `edge://extensions/`.
> Developer mode is not required.
>
> [Learn more from Microsoft](https://support.microsoft.com/en-gb/edge/why-does-microsoft-edge-turn-off-extensions-i-ve-installed).

### Manual Installation

1. Download the extension ZIP from the GitHub Releases section,
   or clone this repository.
2. Extract the downloaded archive, if applicable.
3. Open Microsoft Edge.
4. Navigate to `edge://extensions/`.
5. Enable **Developer mode**.
6. Click **Load unpacked**.
7. Select the extracted extension directory containing
   `manifest.json`, or the `src/` directory if using the repository.
8. Enable Minimalist Tab and open a new tab.

No dependency installation, compilation or build process is required.

## Usage

1. Open the Minimalist Tab extension popup from the browser toolbar.
2. Click **Choose wallpaper**.
3. Select an image from your device.
4. Enjoy your new tab.

To replace the wallpaper, simply select another image. To return to a blank new tab, click **Remove wallpaper**.

Wallpaper changes automatically refresh the current tab if it is the active Minimalist Tab page from which the popup was opened. Other tabs remain unaffected and display the updated wallpaper when refreshed.

### Supported Image Formats

| Format | Extensions      |
| ------ | --------------- |
| JPEG   | `.jpg`, `.jpeg` |
| PNG    | `.png`          |
| WebP   | `.webp`         |
| AVIF   | `.avif`         |

### Image Limits

| Property           | Limit                           |
| ------------------ | ------------------------------- |
| Maximum file size  | 10 MB (10,485,760 bytes)        |
| Maximum resolution | 9 megapixels (9,000,000 pixels) |
| Stored wallpapers  | One                             |

These limits help prevent excessive storage and rendering overhead while allowing high-quality wallpapers, including standard 4K images within the file size limit.

## Privacy

Minimalist Tab is designed to operate entirely on your device.

- Wallpapers are stored locally using IndexedDB.
- No wallpaper or personal data is uploaded to external servers.
- No accounts, analytics, tracking or telemetry are used.
- No additional browser extension permissions are requested.
- No external network requests are initiated by the extension.
- No cloud synchronization is performed.
- Removing a wallpaper deletes it from the extension's logical storage.
- Uninstalling the extension removes its associated local storage through the browser.

For additional information, see the [Privacy Policy](PRIVACY.md).

## Technology Stack

| Technology         | Purpose                                              |
| ------------------ | ---------------------------------------------------- |
| HTML5              | New tab and popup structure                          |
| CSS3               | Styling, adaptive appearance and wallpaper rendering |
| Vanilla JavaScript | Wallpaper management and application logic           |
| IndexedDB          | Local binary image storage                           |
| Blob URLs          | Wallpaper rendering                                  |
| Manifest V3        | Browser extension configuration                      |

Minimalist Tab uses no frameworks, third-party libraries, package managers, backend services or build tools.

## Project Structure

```text
minimalist-tab/
├── src/
│   ├── icons/
│   │   ├── icon-16.png
│   │   ├── icon-32.png
│   │   ├── icon-48.png
│   │   └── icon-128.png
│   ├── manifest.json
│   ├── index.html
│   ├── newtab.js
│   ├── storage.js
│   ├── popup.html
│   └── popup.js
├── assets/
│   ├── logo.png
│   └── screenshots/
├── .gitignore
├── README.md
├── LICENSE
├── PRIVACY.md
└── CHANGELOG.md
```

The `src/` directory contains the complete, independently installable extension. Branding assets, screenshots and documentation are kept outside the distributed extension package.

## Design Philosophy

Minimalist Tab prioritizes simplicity over functionality that is unnecessary for its intended purpose.

The project follows a few fundamental principles:

- Minimal resource consumption.
- Minimal application logic.
- Minimal browser permissions.
- No unnecessary dependencies.
- No persistent background execution.
- No unnecessary user interface elements.
- Privacy by design.
- Readable and maintainable source code.

Features are intentionally limited to preserve the lightweight nature of the extension.

## Known Limitations

- Only one wallpaper can be stored at a time.
- Existing inactive new tabs must be refreshed to display wallpaper changes.
- Wallpapers are centered and scaled to cover the available viewport, which may result in cropping.
- Large images require additional memory during decoding and rendering.
- Resolution validation occurs after initial image decoding, so oversized images may temporarily consume additional memory before being rejected.
- Animated variants of supported image formats may consume additional CPU and memory.
- A brief blank background may appear while the wallpaper is being retrieved from local storage.
- Wallpapers are not synchronized between devices or browser profiles.
- The native extension popup window's outer appearance is controlled by the browser.

These constraints are either intentional design decisions or limitations of native browser behavior.

## Browser Compatibility

Minimalist Tab is developed and tested for Microsoft Edge using Manifest V3.

Compatibility with other Chromium-based browsers may be possible but has not been officially tested.

## Contributing

Bug reports, suggestions and contributions are welcome.

Proposed changes should respect the project's core philosophy of simplicity, privacy and resource efficiency. New features should provide a clear benefit without introducing unnecessary complexity, permissions or dependencies.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

## License

Minimalist Tab is licensed under the MIT License.

See [LICENSE](LICENSE) for licensing information.

---

<p align="center">
    <strong>Minimalist Tab</strong><br>
    One wallpaper. Nothing else.
</p>