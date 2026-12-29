# Daleel · دليل

[![CI](https://github.com/walidchy/Daleel/actions/workflows/ci.yml/badge.svg)](https://github.com/walidchy/Daleel/actions/workflows/ci.yml)

**50 everyday procedures in Morocco, in French and Darija.** Find the right service, check the next step and take a copy of your list to the counter. Each carved door opens a little further as you tick off steps.

[Open Daleel](https://walidchyboub.com/demos/daleel/) · [Case study](https://walidchyboub.com/projects/daleel/)

![Daleel directory with a key below the search box, eight journeys, seven themes and carved doors](docs/screenshots/directory.webp)

## Start with a situation

Don’t know what the service is called? Tap the gold key under the search bar. Pick one of ten situations, answer the follow-up questions and open the suggested guides in order. You can go back to change an answer, or save the result to **Mon dossier**. The questions work offline.

| Find the right door | Ask at the counter |
| --- | --- |
| ![Two guides suggested for a missing bank card and national ID](docs/screenshots/key.webp) | ![A question about a passport application in Darija and French](docs/screenshots/counter.webp) |

- **Helping someone on another phone?** In **Mon dossier**, choose *Partager les guides*, check which topics to include and show the QR code or copy the link. Try the [social aid selection](https://walidchyboub.com/demos/daleel/#liste1=QRN). The recipient reviews the guides before adding any of them.
- **At the counter?** Tap *Au guichet* on any guide. Show a question in Darija and French, copy it or save a PNG. Six follow-ups cover missing papers, originals, fees, a receipt, a return visit and a written reply.
- **Lost your wallet?** Open *Portefeuille perdu*, select what went missing, and see how to contact your bank, report a lost ID and replace your licence.
- **Applying for a public job?** Open [Concours publics](https://walidchyboub.com/demos/daleel/#concours) and save the filing deadline and exam day separately. Export both to your calendar.
- **Moving away to study?** Choose *Après le bac* and keep the scholarship, university residence and meal guides that apply to you.
- **Disputing a phone bill?** Open [Facture ou réseau](https://walidchyboub.com/demos/daleel/#telecom), describe what happened, then copy the draft to review before submitting through the appropriate channel.

| Your folder | Private letter draft |
| --- | --- |
| ![Social aid folder with progress, next steps and calendar export](docs/screenshots/folder.webp) | ![Drafting a telecom complaint locally](docs/screenshots/letter.webp) |

## What it does

- Seven themes cover identity documents, travel, education, employment and business, benefits and rights, everyday services, and banking and insurance.
- Search in either language, including words like `lmin7a`, `bztam` and `sbitar`. Switch between the doors and a compact list.
- Eight journeys suggest related guides. Choose only the ones you need. **Mon dossier** keeps the next step, progress and dates for each selection.
- The adult passport checklist adapts to eight situations. A separate guide covers a child’s first application in Morocco.
- Five calculators estimate vehicle tax, auto-entrepreneur tax, housing aid, shared driving costs and university meals. Confirm all amounts with the relevant service.
- Export a single list or a folder as text and save calendar events with reminders. Reminders require importing the file into a calendar app. Dates are all-day events.
- Prepare six kinds of correspondence in French or formal Arabic. Your own words stay in the language you typed. Fill in the remaining details before sending the letter yourself.
- Open emergency contacts from the header. The SIM guide also lists carrier contacts for calling from another phone.

![Compact directory in Darija at night](docs/screenshots/street-night.webp)

## Privacy and offline use

The guide works offline after a successful first load over HTTPS or localhost. Official websites require an internet connection. Daleel has no account or backend. Your folder, dates and checkmarks are stored in this browser and sync across its tabs. On a shared device, open **Mon dossier** to clear all three. Removing a single guide from the folder keeps its progress.

Sharing is optional. Anyone with the link or QR can read the selected guide topics. The link includes their ordered IDs in the URL fragment. It leaves out dates, answers, passport settings, checkmarks and drafts. The QR is drawn locally. A new device needs an internet connection for its first visit. If you open the app from a local file, links point to the public demo.

Draft text is cleared when you leave a guide. It stays out of browser storage and checklist or calendar exports. Calculator inputs last only for the page session. Avoid entering identity numbers or bank details. A file you download or text you copy remains under your control.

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
| `guides.js`, `services.js` | French and Darija guide content, sources, themes, search words and step icons |
| `tools.js` | Five calculators and calendar file generation |
| `doors.js` | SVG shapes, carvings and emblems for the doors |
| `planner.js` | Guided journeys, related guides and folder actions |
| `key.js` | Situation choices, search suggestions and ordered recommendations |
| `counter.js` | Bilingual questions, follow-ups and local PNG rendering |
| `transfer.js`, `qrcode.js` | Stable link codes, selection preview and local QR generation |
| `letters.js` | Bilingual templates and the local draft editor |
| `app.js` | Navigation, directory, progress, date fields and exports |
| `index.html`, `style.css` | Page structure, day and night colours, phone layout and printing |
| `sw.js` | Offline assets and cache version |

Keep guide and step IDs stable for bookmarks and saved lists. Never reorder the transfer codebook. For new guides, append a code, add a route in the key and write a counter question in both languages. Each guide needs a theme, an official source, both languages, a door and an icon for every step. Use `service` when the action portal differs from the reference page. Update the portfolio copy with its own `tools/daleel.cjs` script after changing the app.

## Sources

Daleel is an independent guide. Check the linked portal for current fees, eligibility, dates and exceptions. A checklist records preparation only. The service provider handles submissions.

The original guides date from 15–24 December 2026. On 29 December 2026 the catalogue grew from 16 to 50 and the social aid guide was updated. Reference pages include the [passport service](https://www.passeport.ma/Home/PiecesAuMaroc), [ANSS](https://anss.gov.ma/fr/etapes-de-demande-de-benefice), [ONOUSC](https://www.onousc.ma/etudiant-marocain), [Mawiidi](https://www.mawiidi.ma/), [ANRT](https://www.anrt.ma/infos-pratiques/ce-que-vous-devez-savoir/reclamations), [CMI](https://www.cmi.co.ma/fr/foire-aux-questions), [CNDP](https://www.cndp.ma/deposer-une-plainte/) and [ANCFCC](https://www.ancfcc.gov.ma/). Emergency numbers follow the list published by the French embassy in Morocco.

Before changing a requirement, check its official source, update both languages and record the review date.

## Tests

Use Node.js 22 or later.

```sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium
node --test tests/daleel.test.cjs
```

The browser suite checks all 50 guides, the eight adult passport situations, compact layouts down to 320 px, offline access, cross-tab changes, calculators, draft privacy, folder exports, print and calendar events. It also checks that the key reaches every guide, the transfer format rejects invalid codes, and the bilingual question cards export offline. Tests run locally without submitting anything to official portals. `CHROMIUM_PATH` can name an installed Chromium.

## Credits

The QR encoder is [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase, bundled with its MIT license. The doors are drawn in code for this project. [Alexandria](https://github.com/Gue3bara/Alexandria) and [Readex Pro](https://github.com/ThomasJockin/readexpro) are used under the SIL Open Font License, and icons come from [Lucide](https://lucide.dev/license) under the ISC license.
