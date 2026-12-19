# Daleel · دليل

A French and Moroccan Darija guide to everyday services. Search in either language for passports, birth records, criminal records, public recruitment, vocational training, train journeys, complaints and consular appointments. Each guide links to its official service.

[Open the official requirements](https://www.passeport.ma/Home/PiecesAuMaroc) · [Official application form](https://www.passeport.ma/FormDemande/FormDemande)

## Follow a checklist

Open the passport guide, select renewal and switch to Darija. Mark documents as ready, then show the remaining items on a phone. Progress is specific to the browser.

![French directory of Moroccan public services](docs/screenshots/directory.webp)

## Try it

[Try the live guide](https://walidchyboub.com/demos/daleel/) without installing anything. To run a local copy with offline support, use Git and Python 3.

```sh
git clone https://github.com/walidchy/Daleel.git
cd Daleel
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. On Windows you can use `py -3` instead of `python`. For a quick preview, open `index.html` directly. No build step or account is required.

Choose a guide. For passports, choose a first application, renewal, or replacement following loss or theft in Morocco or abroad. Select whether the adult is under guardianship. Check off documents as you prepare them, switch languages, or print the checklist.

Progress is stored separately for each situation in this browser when local storage is available. The app collects no identity numbers or document scans. On a shared device, clear site data to remove all saved lists.

Choose **À préparer** to focus on unfinished items. Copy, text download and print always include the full list with checkmarks, the selected situation, the review date and the official source. Use the print dialog to save a PDF.

After the first successful visit over HTTPS or localhost, supported browsers cache the guide for offline use. The government portal still needs a connection. The text download works without clipboard access and includes the full checklist even when filtering. Open tabs share checkmarks on the same origin. If browser storage is disabled, keep a download before closing the tab.

Deploy the six public files together, including `sw.js` beside `index.html`. Use a dedicated directory for Daleel to scope the service worker. Opening the local file directly works without a service worker.

## Edit the guide

The page structure lives in `index.html`, layout and print rules in `style.css`, and translations and checklist rules in `app.js`. If you add assets, update the list in `sw.js` and bump the cache version. Run the tests from the repository root.

## Scope and sources

Passport requirements for adults applying in Morocco were reviewed on 15 December 2026 against the Moroccan passport portal linked above. The location of a loss or theft changes where it must be declared. The application itself is assumed to be filed in Morocco. For minors or applications filed abroad, consult the official portal.

The additional guides are navigation aids. Check the source linked in each guide for current availability, fees and eligibility. The directory, official URLs and translated steps live in the guides object in app.js. Keep guide and step IDs stable to preserve bookmarks and progress.

Before changing requirements, verify both adult categories against the official source, update both languages in `app.js`, and revise the review date. Check all four request types for each category in French and Darija, including print and progress after reload.

## Offline checks

Open the served page once while connected. In the same browser, disconnect and reload the guide. Change a checklist item and refresh again to verify local progress. External official forms still need a network connection. This static app requires no API credentials or database.

[Darija mobile view](https://walidchyboub.com/projects/daleel/#screen/4)

## Browser tests

Use Node.js 20 or later. Install the test dependency with `npm install --no-save --package-lock=false playwright-core` and Chromium with `npx playwright-core install chromium`, or set `CHROMIUM_PATH` to an existing Chromium executable. Run `node --test tests/daleel.test.cjs`. The tests open the local app and do not submit any application.
