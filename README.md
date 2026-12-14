# Orbit

[Download for Mac](https://github.com/omkarvdeshpande017-design/orbit-browser/releases/download/v1.0.0/Orbit-1.0.0-macOS-arm64.zip) · [Website](https://omkarvdeshpande017-design.github.io/orbit-browser/) · [Workshop](https://omkarvdeshpande017-design.github.io/orbit-browser/guide/)

Orbit 1.0.0 is an experimental build for Apple silicon Macs. The download is locally signed and has no Apple notarization. If macOS blocks it, keep your security settings enabled and run the project from source.

![Orbit new tab with the Sunrise theme](preview.png)

A small desktop browser for learning how tabs, navigation, search and local storage fit together. Open [the illustrated workshop](https://omkarvdeshpande017-design.github.io/orbit-browser/guide/) in a browser for the full steps, source listings and coding exercises.

Use Node.js 24 with npm. On a fresh copy run `npm ci` once. The first launch may fetch Electron from the network.

| Command | Result |
| --- | --- |
| `npm run lesson` | Open the introductory, single-page example |
| `npm start` | Run the complete browser |
| `npm test` | Check navigation and profile rules |
| `npm run smoke` | Open a temporary window and test against a local server |
| `npm run smoke -- --online` | Also check example.com over HTTPS |
| `npm run pack` | Package for the current computer under release/ |

In the browser, use the sliders button to change the theme or search provider. Edit `productName` in `package.json` to rename the app. Save your edits, quit and run `npm start` again. Use `npm run pack` to update the app in release/.

This project was tested on an Apple silicon Mac. The Mac package has a local ad hoc signature. Rebuilding replaces the matching subfolder of release/. Keep personal files outside this project.

## Limits

Use public, non-sensitive pages for learning. Electron warns about [the risks of displaying untrusted content](https://www.electronjs.org/docs/latest/tutorial/security). Orbit lacks automatic security updates and an independent security review. Site permissions, downloads and ordinary remote HTTP are blocked. Some sites will not work. Use a maintained browser for sensitive activity.

Orbit saves full URLs, bookmarks, recent pages and settings in orbit-profile.json under the app's user data folder. It uses a separate persistent site session for cookies and other site data. The source archive excludes profiles, runtime downloads and builds.
