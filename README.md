# 🎲 Heaven of Dice — Tournament Ranking

[![CI](https://github.com/VivicatcHub/HOD_Tournaments/actions/workflows/ci.yml/badge.svg)](https://github.com/VivicatcHub/HOD_Tournaments/actions/workflows/ci.yml)
[![Live site](https://img.shields.io/badge/live-vivicatchub.github.io-7c3aed)](https://vivicatchub.github.io/HOD_Tournaments/)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
[![License](https://img.shields.io/badge/license-attribution-green)](LICENSE.md)

Live tournament rankings for the **Heaven of Dice** association, read from a public Google Sheet and refreshed every 30 seconds.

**👉 [vivicatchub.github.io/HOD_Tournaments](https://vivicatchub.github.io/HOD_Tournaments/)**

![HOD Tournaments screenshot](docs/screenshot.png)

## Features

- 🔍 Search a participant by name: their row is highlighted and pinned at the bottom when scrolled out of view
- 🔄 Auto-refresh every 30 seconds, with loading and error messages
- 📋 Several tournament sheets, each with its own sort order
- ➕ Optional extra columns from the sheet (“Afficher colonnes”)
- ✨ Animated podium and glowing scores better than the average

## Quick start

> [!NOTE]
> Requires **Node.js 20.19+** (or 22.12+) and npm.

```bash
git clone https://github.com/VivicatcHub/HOD_Tournaments
cd HOD_Tournaments
npm ci
npm run dev
```

Then open <http://localhost:5173/HOD_Tournaments/>.

## Configuration

Everything lives in [`src/config.json`](src/config.json):

```json
{
  "sheetId": "YOUR_SHEET_ID",
  "sheets": [
    { "name": "MTGHebdo", "ascending": [false, true] },
    { "name": "Sheet2", "ascending": true }
  ]
}
```

| Key         | Description                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `sheetId`   | The ID in `https://docs.google.com/spreadsheets/d/<ID>/edit`. The sheet must be **public**.      |
| `name`      | The tab name in the Google Sheet, shown in the sheet selector.                                     |
| `ascending` | `true` / `false` to sort on the 2nd column, or an array with one boolean per column from the 2nd: `[false, true]` sorts by the 2nd column descending, then breaks ties with the 3rd ascending. |

> [!TIP]
> The first column is used as the name and the second as the score, whatever their headers. Every other column is shown only when “Afficher colonnes” is checked.

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the dev server                         |
| `npm run build`     | Build the site into `dist/`                  |
| `npm run preview`   | Serve the production build locally           |
| `npm test`          | Run the tests (Vitest)                       |
| `npm run typecheck` | Check types with TypeScript                  |
| `npm run lint`      | Lint with ESLint                             |
| `npm run deploy`    | Build and publish `dist/` to GitHub Pages    |

## Deploy

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch, which GitHub Pages serves at <https://vivicatchub.github.io/HOD_Tournaments/>.

## Notes

> [!IMPORTANT]
> Data goes through [gsx2json](https://gsx2json.com), limited to **100 requests per minute**. Each open tab makes one request every 30 seconds; when the limit is hit, the page shows an error and retries 30 seconds later.

- **Enchant effect** (glow on scores better than the average): every 30 s, at 0 s, 30 s, 60 s…
- **Dance effect** (top 3): every 30 s, at 15 s, 45 s, 75 s…

## Troubleshooting

| Problem                     | Fix                                                                     |
| --------------------------- | ----------------------------------------------------------------------- |
| “Impossible de charger…”    | Check that the Google Sheet is public and that `sheetId` is correct     |
| Wrong name or score columns | Put the name in the 1st column and the score in the 2nd                 |
| Wrong order                 | Check `ascending` for this sheet in `src/config.json`                   |

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 3 and CSS animations
- gsx2json (Google Sheets as JSON)
- Vitest + Testing Library

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Pull requests are welcome.

## License

Free to use for any purpose, as long as **Vivicaty** is credited. See [LICENSE.md](LICENSE.md).
