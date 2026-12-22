# PawYears | Pet Age and Lifespan Calculator

**[Open the live pet calculators at pettime.ccwu.cc](https://pettime.ccwu.cc/)**

PawYears is a free pet age and lifespan calculator for dogs, cats, rabbits, hamsters, guinea pigs, and pet birds. Compare dog years or cat years to human years, find life stages for small pets and birds, and look up published lifespan ranges by adult dog size, cat living environment, or pet species. Enter a pet's age in years and months. The calculators run in your browser.

## Find a calculator for your pet

| Pet | Age and life stage | Lifespan |
| --- | --- | --- |
| Dog | [Dog years to human years by adult size](https://pettime.ccwu.cc/dog-age-calculator/) | [Dog lifespan by size and selected breeds](https://pettime.ccwu.cc/dog-lifespan-calculator/) |
| Cat | [Cat years to human years](https://pettime.ccwu.cc/cat-age-calculator/) | [How long do indoor and other pet cats live?](https://pettime.ccwu.cc/cat-lifespan-calculator/) |
| Rabbit | [Rabbit age and life stages](https://pettime.ccwu.cc/rabbit-age-calculator/) | [Domestic rabbit lifespan](https://pettime.ccwu.cc/rabbit-lifespan-calculator/) |
| Hamster | [Hamster age in months and life stage](https://pettime.ccwu.cc/hamster-age-calculator/) | [Syrian, dwarf, and Chinese hamster lifespan](https://pettime.ccwu.cc/hamster-lifespan-calculator/) |
| Guinea pig | [Guinea pig age and life stage](https://pettime.ccwu.cc/guinea-pig-age-calculator/) | [Guinea pig lifespan reference](https://pettime.ccwu.cc/guinea-pig-lifespan-calculator/) |
| Pet bird | [Pet bird life stage by species](https://pettime.ccwu.cc/bird-age-calculator/) | [Budgie, cockatiel, and African grey lifespan](https://pettime.ccwu.cc/bird-lifespan-calculator/) |

See the [pet lifespan reference chart and worked examples](docs/pet-lifespan-reference.md) to compare species and understand how the calculator uses each range.

## 7-year-old small dog in human years

A **7-year-old small dog is approximately 44 human years old** on the American Kennel Club (AKC) chart. The small-dog category covers an adult weight of up to 20 lb (about 9 kg).

| Adult dog size | Adult weight | 7 dog years in approximate human years |
| --- | --- | --- |
| Small | Up to 20 lb | 44 |
| Medium | 21–50 lb | 47 |
| Large | 51–100 lb | 50 |
| Giant | Over 100 lb | 56 |

The [AKC chart](https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/) covers ages 1–16 and gives a different comparison for each adult-size group. Use the [full dog age chart](https://pettime.ccwu.cc/dog-age-calculator/#quick-reference) to look up another age.

## How old is my cat in human years?

A 6-month-old kitten compares to about 10 human years, and a 2-year-old cat compares to about 24. PawYears uses International Cat Care's reference chart and shows the cat's life stage alongside the comparison. [Cat age chart and calculator](https://pettime.ccwu.cc/cat-age-calculator/#quick-reference) · [International Cat Care reference](https://www.icatcare.org/advice/how-to-tell-your-cats-age-in-human-years)

## About this project

This repository contains the PawYears calculator models, static pages, assets, website generator, and tests. It uses HTML, CSS, and native JavaScript. Explore the [pet data and sources](public/assets/pet-data.mjs) and the [calculation models](public/assets/models.mjs), or run the site locally.

## About the developer

PawYears is developed by Aotian Long (龙傲天). Visit the developer’s personal blog for project notes and technical updates:

- [aotianbook.ccwu.cc](https://aotianbook.ccwu.cc/)
- [aotianbook.pages.dev](https://aotianbook.pages.dev/)
- Email: [z1900455774@outlook.com](mailto:z1900455774@outlook.com)

## Run locally

Use Node.js 20 or newer for the build, local server, and tests. The project has zero npm dependencies.

```sh
npm run build
npm start
```

Visit [http://127.0.0.1:3000/](http://127.0.0.1:3000/). The ZIP includes a generated site in `public/`. Any static HTTP server with directory index support can serve it, including `python3 -m http.server 3000 -d public`. The included Node server also supports a custom HTTP 404 and clean-URL redirects.

```sh
npm test
```

The tests cover model bounds, year/month conversion, distinct pet and dog-size models, remaining lifespan, missing data, static routes, internal links, metadata, and default ad settings. In a browser, wait for `navigator.serviceWorker.ready` before using the developer tools to switch offline. Reload a calculator and submit an age to verify offline access. Use HTTPS in production. Loopback HTTP works for local service worker testing.

## Project structure

| Path | Purpose |
| --- | --- |
| `public/index.html` and `public/*/index.html` | Generated homepage, tools, and site information pages |
| `public/404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg` | Static hosting and search assets |
| `public/assets/pet-data.mjs` | Pet and variant data, age charts, published ranges, and source links |
| `public/assets/models.mjs` | Pure age validation, per-species stage models, interpolation, and lifespan arithmetic |
| `public/assets/app.mjs` and `view.mjs` | Form and results behavior with shared markup |
| `public/assets/styles.css` | Responsive layout and design |
| `public/assets/ads-config.mjs` and `ads.mjs` | Ad configuration and shared loader |
| `public/sw.js` and `scripts/sw-template.js` | Generated offline worker and source template |
| `scripts/build.mjs`, `scripts/copy.mjs`, and `scripts/references.mjs` | Static HTML, original page copy, and sourced reference tables generated from calculator data |
| `site.config.mjs` | Canonical origin, search verification, and public contact settings |
| `tests/` | Node test runner suites |

The build hashes HTML, browser assets, and the worker template to version the offline cache. The service worker stores only first-party static site resources. Age inputs stay in the open page and its form controls.

## Calculation sources and limits

| Pet | Age method | Lifespan reference |
| --- | --- | --- |
| Dog | American Kennel Club size-specific chart for ages 1–16. Stages use the [AAHA framework](https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/) with approximate cutoffs. [AKC dog age chart](https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/) | Four adult size groups and selected breeds. [AKC dog lifespan guide](https://www.akc.org/expert-advice/health/how-long-do-dogs-live/) |
| Cat | Published age comparison and six life stages, with month-level interpolation up to 25 years. [International Cat Care](https://www.icatcare.org/advice/how-to-tell-your-cats-age-in-human-years) | General and indoor ranges. [PetMD cat lifespan guide](https://www.petmd.com/cat/care/how-long-do-cats-live) |
| Rabbit | Maturity and senior transition bands. [RSPCA rabbit guide](https://www.rspca.org.uk/adviceandwelfare/pets/rabbits) | 8–12 years for a domestic rabbit. [RSPCA rabbit guide](https://www.rspca.org.uk/adviceandwelfare/pets/rabbits) |
| Hamster | Early life and senior groupings, with conservative handling of the Winter White type. [PetMD hamster lifespan guide](https://www.petmd.com/exotic/general-health/how-long-do-hamsters-live) | General and type-specific ranges. The Winter White source gives a point estimate, so the tool leaves its range unavailable. [PetMD hamster lifespan guide](https://www.petmd.com/exotic/general-health/how-long-do-hamsters-live) |
| Guinea pig | Broad editorial age groups based on the published lifespan. [MSD Veterinary Manual](https://www.msdvetmanual.com/all-other-pets/guinea-pigs/description-and-physical-characteristics-of-guinea-pigs) | 5–8 years for a pet guinea pig. [MSD Veterinary Manual](https://www.msdvetmanual.com/all-other-pets/guinea-pigs/description-and-physical-characteristics-of-guinea-pigs) |
| Bird | Broad, type-specific stages anchored to veterinary lifespan references. | Budgerigar 6–10 years, cockatiel 10–14 years, Congo African grey 45–55 years, Timneh African grey 40–50 years. [VCA budgerigar](https://vcahospitals.com/know-your-pet/budgies---general) · [VCA cockatiel](https://vcahospitals.com/know-your-pet/cockatiels---general) · [VCA African grey](https://vcahospitals.com/know-your-pet/african-grey-parrots---general) |

Very young puppies and pets beyond the published dog or cat age chart receive a life stage without a human-year figure. The smaller mammals and birds use life-stage models. Enter ages as whole years plus 0–11 additional months. Zero is a valid age when entered explicitly. The input ceiling is 150 years.

Remaining lifespan is the current age subtracted from both reference endpoints. The lower difference has a floor of zero. At or above the upper endpoint, the remaining range is unavailable. This is an educational comparison to group-level figures and carries no individualized survival prediction or medical diagnosis.

## Update a model or add a pet

1. Add or revise sourced ranges and variants in `public/assets/pet-data.mjs`. Durations are stored in months. Use a null range when evidence cannot support two endpoints.
2. Add or update the species in `stageModels` in `public/assets/models.mjs`. Add a `humanModels` entry only when a defensible comparison chart exists. Keep chart boundaries explicit. Select useful sample ages and variants for the species reference table in `scripts/references.mjs`.
3. For a new pet, add its icon symbol in `public/assets/icons.svg`, color variables in `public/assets/styles.css`, and original age and lifespan page copy in `scripts/copy.mjs`. The build generates both URL directories, the selector option, related tool links, sitemap entries, and offline cache entries from the data.
4. Run `npm run build` and `npm test`. Verify the new routes and result states in a browser.

## Deploy on Cloudflare Pages

1. Set `SITE_URL` to the final HTTPS origin in `site.config.mjs` or as a Cloudflare Pages **Production** environment variable. Leave the preview environment unconfigured to keep its generated pages set to `noindex`. Set `CONTACT_EMAIL` to the operator address to populate the contact page. The unconfigured build uses a reserved canonical domain and applies `noindex`.
2. For Git integration, create a Pages project, choose framework preset **None**, enter build command `npm run build`, and set the output directory to `public`. Use Node 20 or newer and point the root directory at the folder containing `package.json`.
3. For Direct Upload, build locally with the production configuration and upload the contents of `public/`. If uploading as a ZIP, place `index.html` at its archive root. Pages serves the nested directory indexes and uses the top-level `404.html` for unknown paths.
4. Add the actual domain in Pages. Use the custom domain as the primary URL. Check that the homepage and a deep calculator URL return HTTP 200, and that an unknown path returns HTTP 404. For the live homepage and tool page, check that the canonical points to the custom domain and that indexing is allowed by the HTML meta tags and HTTP response headers. Check that `/robots.txt` points to `/sitemap.xml` on the custom domain and that all sitemap entries use that domain. If you choose a preferred hostname, redirect the other public hostname to it.
5. For HTML meta tag verification, set `GOOGLE_SITE_VERIFICATION` to the Google Search Console URL-prefix property token and `BING_SITE_VERIFICATION` to the Bing Webmaster Tools token, then rebuild and deploy. The home page emits Google’s `google-site-verification` and Bing’s `msvalidate.01` tags. Google Search Console domain properties use DNS verification. Submit the live `sitemap.xml` to both services after verification.

Cloudflare Pages only serves static files. Node is used during development and the build. Use Google Search Console and Bing Webmaster Tools to check live indexing and compare impressions, clicks, and click-through rates by page and query before expanding into new URLs.

## Enable AdSense after approval

The publisher and four slot IDs are empty and advertising is disabled. The loader runs only over HTTPS on a configured production host and requires an approved CMP integration to permit requests. Localhost and the Codex hosted preview are excluded.

| Config in `public/assets/ads-config.mjs` | What it controls |
| --- | --- |
| `ADSENSE_ENABLED` | Deployment switch |
| `ADSENSE_PUBLISHER_ID` | Approved Google publisher identifier |
| `AD_SLOT_HEADER` | Banner below the header |
| `AD_SLOT_RESULT` | Below the calculation result after a valid submission |
| `AD_SLOT_CONTENT` | Middle of the content |
| `AD_SLOT_FOOTER` | Above the footer |
| `PRODUCTION_HOSTS` | Approved production hostname allowlist |
| `waitForConsent` | Adapter to the operator’s Google-certified CMP |

Once approved, enter the real IDs for the placements you intend to show. Integrate the CMP’s official tag and API as instructed by that provider. Implement `waitForConsent` as a function returning a promise that resolves to `true` only when the chosen CMP permits an ad request. The function can wait for CMP startup and a user decision. It should resolve `false` when requests are disallowed. PawYears does not derive consent from location, browser storage, or a homegrown dialog.

Update the privacy page copy and the CMP controls to describe the actual integration before enabling ads. Add the exact authorized seller line from AdSense to `public/ads.txt` if required. Rebuild after modifying the ad config and deploy with the production host allowlisted. The shared loader injects the AdSense script once, keeps unconfigured placements hidden, reserves space for enabled placements, and isolates ad errors from the calculator.

The project ships with locally hosted DM Sans and Instrument Serif fonts under their included SIL Open Font License files. The hero and social preview image were generated for this project and compressed before use.
