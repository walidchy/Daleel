# Daleel · دليل

[![CI](https://github.com/walidchy/Daleel/actions/workflows/ci.yml/badge.svg)](https://github.com/walidchy/Daleel/actions/workflows/ci.yml)

A guide to eight everyday procedures in Morocco, in French and Darija: passport, birth certificate, criminal record, public recruitment, vocational training, train travel, complaints and consular appointments.

[Open the guide](https://walidchyboub.com/demos/daleel/) · [Case study](https://walidchyboub.com/projects/daleel/)

![Eight Moroccan doors in a row, one for each procedure. Three of them stand open](docs/screenshots/directory.webp)

Each procedure is a door. It opens a little further with every paper you tick, and stands wide open when the list is complete.

| | |
| --- | --- |
| ![Passport renewal in French with three of four papers ready](docs/screenshots/checklist.webp) | ![Train travel in Darija, read from right to left, with every step done](docs/screenshots/darija.webp) |
| ![Public recruitment with one of three steps done](docs/screenshots/jobs.webp) | ![A complaint in night mode](docs/screenshots/night.webp) |

![The directory, a passport list, the same list in Darija and a birth certificate at night, on phones](docs/screenshots/phone.webp)

## What it does

- Finds a procedure in either language, also by a word people really use, such as "baspor" or "boraq".
- Adapts the passport list to eight situations: first request, renewal, loss or theft in Morocco or abroad, each with or without a legal guardian.
- Shows both titles, because offices and papers use both languages.
- Remembers your progress in this browser. Open tabs share it.
- Prints on one page, downloads as a text file or copies the full list with its official source.
- Works offline after the first visit.

Nothing is sent anywhere. The guide asks for no identity number and no document. On a shared device, clear the site data to remove your lists.

## Run it

There is nothing to build or to configure.

```sh
git clone https://github.com/walidchy/Daleel.git
cd Daleel
python3 -m http.server 8080 --bind 127.0.0.1
```

Open <http://127.0.0.1:8080>. On Windows, use `py -3` instead of `python3`. You can also open `index.html` directly, without offline support.

To publish it, upload everything except `tests`, `docs` and `.github` to any static host. `404.html` expects the guide at the root of its domain.

## Edit the guides

| File | What it holds |
| --- | --- |
| `app.js` | Every text in both languages, the passport rules and the steps of the guides |
| `doors.js` | The eight doors: arch, colour, carving and what waits behind them |
| `index.html`, `style.css` | The page, the day and night colours and the print layout |
| `sw.js` | The files kept for offline use. Raise the version when you add one |

Keep the IDs of guides and steps, because bookmarks and saved progress depend on them. A new guide needs an entry in `guides` in `app.js`, a look in `doors.js` and a picture for each step in `icons`.

## Sources

Passport requirements for adults who apply in Morocco were checked on 15 December 2026 against [passeport.ma](https://www.passeport.ma/Home/PiecesAuMaroc). The place of a loss or theft changes where it has to be declared. For minors and for applications abroad, use the official portal.

The other seven guides were written on 18 December 2026. They help you find your way: check fees, dates and conditions on the official site that each guide links to. Daleel is independent and not a government service.

Before you change a requirement, check it for both kinds of applicant, update both languages and the date of the review.

## Tests

Use Node.js 22 or later.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node --test tests/daleel.test.cjs
```

The tests cover all eight passport situations in both languages, progress across reloads and tabs, print, download, offline use, the doors and every screen width from 320 px. They submit nothing. `CHROMIUM_PATH` can name an installed Chromium.

## Credits

The doors are drawn in code for this project. [Alexandria](https://github.com/Gue3bara/Alexandria) and [Readex Pro](https://github.com/ThomasJockin/readexpro) are used under the SIL Open Font License, and icons come from [Lucide](https://lucide.dev/license) under the ISC license.
