# Modra škura

A demo website for an invented holiday apartment business in Baška on the island of Krk: three apartments, in Croatian, English and German. The business, its address, phone number and prices are made up, and the footer says so on every page.

The site is static. `npm run build` writes plain files to `out/` and any web host can serve them. There is no server, no database, no cookies and no tracking.

## Running it

You need Node 20.9 or newer.

```
npm install
npm run dev      # the site at http://localhost:3000, reloads as you edit
npm run build    # writes the finished site to out/
npm run serve    # serves out/ at http://localhost:4173
npm test         # runs the Playwright tests against out/, so build first
```

Before the first `npm test`, download the test browser with `npx playwright install chromium`.

## Where things are

| What | Where |
| --- | --- |
| Business name, contacts, apartments, seasons, prices, distances, map position | `src/config/site.ts` |
| Text, one file per language | `src/content/hr.ts`, `en.ts`, `de.ts` |
| Colours and fonts | `src/app/theme.css` |
| Original photos | `photos/` |
| Photo credits | `src/config/photos.ts` |
| Pages | `src/app/[lang]/` |
| Tests | `tests/` |

Prices, dates, distances and plurals are formatted per language in `src/lib/format.ts`, so a number is typed once in the config and never in the text files.

## New client in 10 steps

1. Copy the project into a new repository and run `npm install`.
2. In `src/config/site.ts` change the name, the site address, the contact details, check-in and check-out times, the map position and the distances.
3. In the same file describe the apartments (guests, size, beds, amenities), then the seasons with their prices and minimum stays. If you rename an apartment id, TypeScript points at every text that still uses the old one.
4. Put the client's photos in `photos/` and delete the demo ones. The file name is the photo's id. The home page uses `bay`, the location page uses `valley` and `beach`; keep those three names or change them in the two pages and in `scripts/photos.mjs`. List each apartment's photos under `photos` in the config, the cover photo first. Then run `npm run photos`.
5. In `src/config/photos.ts` give every photo its author, licence and source, or write `'own'` for photos the client took or paid for.
6. Rewrite the text in `src/content/hr.ts`, then in `en.ts` and `de.ts`. The alt texts for the photos are at the end of each file. TypeScript reports any key a language is missing.
7. Set the client's colours and fonts in `src/app/theme.css`. Font files go in `src/fonts` and are declared in `src/app/fonts.css`. The icon in `src/app/icon.svg` has its two colours written in the file.
8. Go through the privacy text with the client: hosting, how long enquiries are kept, whether they use WhatsApp. Then set `privacyUpdated` and `privacyReviewed: true` in the config. Until then the page shows a warning that it is a template.
9. Set `demo: false` and `noindex: false` in the config.
10. Run `npm run build` and `npm test`, look through the site with `npm run serve`, and upload the contents of `out/` to the host.

The tests look for texts from the demo, such as form labels and apartment names. After step 6 they need the client's wording.

To drop a language, remove it from `locales` in `src/config/site.ts`, delete its file in `src/content` and follow the TypeScript errors.

If the site is served from a sub-folder, set `BASE_PATH` for the build: `BASE_PATH=/folder npm run build`, or in PowerShell `$env:BASE_PATH='/folder'; npm run build`.

## Hosting

The demo is on GitHub Pages at https://charles340.github.io/modra-skura/. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it after every push to `main`. Pages serves a project from a sub-folder, so the workflow sets `BASE_PATH` to the repository name.

A client site on its own domain does not need `BASE_PATH`. Any static host will do: the build command is `npm run build` and the folder to publish is `out`.

## How a few things work

The enquiry form sends nothing by itself. It checks the dates against the seasons and minimum stays in the config and the number of guests against the apartment, then opens the visitor's email program or WhatsApp with the message written.

The map on the location page is an OpenStreetMap embed. It is added to the page only after the visitor presses the button, so no request reaches OpenStreetMap before that.

`noindex: true` adds a robots meta tag to every page and makes `robots.txt` refuse all crawlers. Lighthouse lowers the SEO score for this, which is expected on the demo.

The fonts are Bricolage Grotesque and Figtree, both under the SIL Open Font License. They are served from the site itself, and the licence texts are next to the font files.

`scripts/fix-export.mjs` runs after every build. Next.js 16.5 on Windows writes some prefetch files into folders where the browser does not look for them, and the script moves them. On other systems it finds nothing to do.

## Photos

The demo photos come from Wikimedia Commons and are all CC0. Authors and sources are in `src/config/photos.ts` and at the bottom of the privacy page. The landscape photos were taken on Krk. The interiors are unrelated rooms and do not show a real property.
