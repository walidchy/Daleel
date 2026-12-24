# Daleel · دليل

[![CI](https://github.com/walidchy/Daleel/actions/workflows/ci.yml/badge.svg)](https://github.com/walidchy/Daleel/actions/workflows/ci.yml)

A guide to sixteen everyday procedures in Morocco, in French and Darija, grouped into four streets: **papers** (passport, national ID card, birth certificate, criminal record, consular appointment), **road and travel** (driving licence, car vignette, train), **studies and work** (after the bac, scholarship, OFPPT training, public competitions) and **aids and rights** (auto-entrepreneur, direct social aid, housing aid, complaints).

[Open the guide](https://walidchyboub.com/demos/daleel/) · [Case study](https://walidchyboub.com/projects/daleel/)

![Sixteen Moroccan doors along a street, one for each procedure, above the next dates to remember](docs/screenshots/directory.webp)

Each procedure is a carved door. It opens a little further with every step you tick, and stands wide open when the list is complete.

| | |
| --- | --- |
| ![The car vignette guide with its facts and a calculator that estimates the amount](docs/screenshots/checklist.webp) | ![The national ID card in Darija, read from right to left](docs/screenshots/darija.webp) |
| ![The after-the-bac guide with its steps](docs/screenshots/jobs.webp) | ![The driving licence guide in night mode](docs/screenshots/night.webp) |

![The directory, the vignette with its calculator, the auto-entrepreneur guide in Darija and the scholarship at night, on phones](docs/screenshots/phone.webp)

## What it does

- Finds a procedure in either language, by theme or by a word people really use, such as "baspor", "boraq" or "lafinit".
- Prepares each procedure step by step, with the official fees, ceilings and deadlines stated up front.
- Adapts the passport list to eight situations: first request, renewal, loss or theft in Morocco or abroad, each with or without a legal guardian.
- Estimates the car vignette, an auto-entrepreneur's yearly tax and the housing aid, from the official scales.
- Keeps a date to remember (an appointment or an expiry) on the home page, and exports it to a calendar with reminders.
- Lists the emergency numbers to call.
- Shows both titles, because offices and papers use both languages.
- Remembers your progress and dates in this browser. Open tabs share them.
- Prints on one page, downloads as a text file or copies the full list with its official source.
- Works offline after the first visit.

Nothing is sent anywhere. The guide asks for no identity number and no document. The calculators run in the browser. On a shared device, clear the site data to remove your lists.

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
| `guides.js` | Every text in both languages: the passport rules, the steps, facts, themes and emergency numbers |
| `tools.js` | The calculators, the dates and the calendar export |
| `doors.js` | The sixteen doors: arch, colour, carving and what waits behind them |
| `app.js` | The page: directory, checklists, dates, calculators and exports |
| `index.html`, `style.css` | The markup, the day and night colours and the print layout |
| `sw.js` | The files kept for offline use. Raise the version when you add one |

Keep the IDs of guides and steps, because bookmarks and saved progress depend on them. A new guide needs an entry in `guides` in `guides.js`, a theme, a look in `doors.js` and a picture for each step in `icons`. A guide with a sum to work out names a calculator in `tools`, and one with a yearly deadline gives its month and day.

## Sources

Passport requirements for adults who apply in Morocco were checked on 15 December 2026 against [passeport.ma](https://www.passeport.ma/Home/PiecesAuMaroc). The place of a loss or theft changes where it has to be declared. For minors and for applications abroad, use the official portal.

The other fifteen guides were written on 18 and 24 December 2026 from the official portals, the national portal maroc.ma and the Moroccan press. Fees, ceilings, tariffs and dates change, so each guide links to its official site and the calculators state that their result is only an estimate. The emergency numbers follow the list published by the French embassy in Morocco. Daleel is independent and not a government service.

Before you change a requirement, check it on the official site, update both languages and the date of the review.

## Tests

Use Node.js 22 or later.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node --test tests/daleel.test.cjs
```

The tests cover all eight passport situations in both languages, progress across reloads and tabs, the themes, the calculators, the saved dates and their calendar export, the emergency numbers, print, download, offline use, the doors and every screen width from 320 px. They submit nothing. `CHROMIUM_PATH` can name an installed Chromium.

## Credits

The doors are drawn in code for this project. [Alexandria](https://github.com/Gue3bara/Alexandria) and [Readex Pro](https://github.com/ThomasJockin/readexpro) are used under the SIL Open Font License, and icons come from [Lucide](https://lucide.dev/license) under the ISC license.
