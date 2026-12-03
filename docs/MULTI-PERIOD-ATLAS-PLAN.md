# Multi-period atlas delivery plan

**Decision recorded 3 December 2026.** Deliver one map with a slider that snaps to documented circa years. Make every credible source in the project discoverable from that map. Build coverage across periods in the same release. A visitor should be able to move from the early city's defenses to Morisco workshops to Granada's nineteenth-century street plan and see exactly what supports each view.

The starting point is 150 sources in the working catalog, 58 published c. 1492 features, and 39 c. 1550 geometries under internal review. M10.5 continues to govern review of the c. 1550 reconstruction. The new public experience can show evidence for an individual place or city plan as soon as its citation, date and geographic scope are established. Completing a citywide reconstruction is independent of opening a period for exploration.

## What a visitor gets

- Drag, tap or use the keyboard to select a labeled stop. The map, sources, search results and place details update together. Each stop describes its actual coverage, such as “early defenses and water supply” or “city plan surveyed in 1796.”
- Select a place to see what the source documents there, when, with what certainty, and where to read it. Select a source to see its associated places and periods. A work on several sites can appear at each site under one citation.
- Open **Sources** from the map to browse the whole catalog, including citywide maps, regional studies, present-day survey controls and research announcements. Each record says what it can support. Sources whose location is uncertain remain discoverable by area or in the list. An archive plan can be useful on day one through its dated catalog link, ahead of any licensed, georeferenced overlay.

## Candidate stops for the first release

Start with c. 1100, 1492, 1550 and 1800 in the first working build. In the same delivery, use the full catalog audit to add the other supported stops. These are working labels. Choose the representative year and documentary window from the actual evidence, and show both in the interface.

| Candidate | First material to put on the map | Dating or spatial question to resolve |
| --- | --- | --- |
| Late Antiquity | Eliberri and occupation of the Albaicín | The study covers the fourth through eighth centuries. A circa stop needs a dated phase that can be described accurately. The broader study can appear under Sources immediately. |
| c. 1100 | Alcazaba Qadima, Placeta de las Escuelas, Monaita, early water defenses | Record the observed stretch or excavation site and the evidence for its date. Mark the earlier tower at Laurel Alta as provisionally dated. |
| c. 1492 | Existing published city, Nasrid estates, domestic sites and palace hydraulics | Carry forward the 58 reviewed features and their links. Identify proposals such as the shared Comares–Leones hydraulic system as interpretations. |
| c. 1550 | Converted religious buildings, imperial works, Horno del Vidrio and Monte de Piedad | Distinguish the earlier dwelling from the glassworking phase. Link the overlapping excavation reports to the same complex. Surface reviewed claims individually. |
| c. 1600 | Vico's city view and dated transformations around the turn of the century | Display the plate's date and edition. Link the 1795 impression to the earlier city it depicts. |
| c. 1800 | Dalmau's 1796 city survey and 1819 territorial survey | Show their different dates and extents. Offer the municipal council index as a route to documents. |
| Mid-19th century, c. 1900, early 1940s | The 1853 plan, Darro works, the 1889 water network, the 1909 city plan, district maps and planning proposals | Group close surveys where useful. Distinguish surveyed conditions, later reconstructions and proposed works. |

## Implementation checklist

**Today’s scope runs through phases 1–5.** Start the catalog audit and slider together. Phase 3 can proceed period by period as records become ready. Use the four-stop build to exercise the interface early and the full-catalog reconciliation to determine completion.

### Running this plan across Codex jobs

Take one numbered subphase or one catalog batch per job. Each job below has its own check. The parent phase checkboxes describe release acceptance and can span several jobs.

At the start of a job, add a row to the status log with the subphase, exact source IDs or UI behavior in scope, and the next unchecked item. For catalog work, save each completed source association under its stable ID as you go. For UI work, save and test one working interaction at a time. Update the row after each verified slice with files changed, checks passed or failed, and the first unfinished ID or interaction. If time runs short, shrink the batch and leave the remainder in that row. A fresh job can inspect the working tree and rerun the recorded check even if the previous job ended before writing a final message.

### Job sequence

| Job | Work that fits one run | Check and handoff |
| --- | --- | --- |
| 1a · Inventory | Capture the 150 baseline IDs in registry order in the coverage report. Define the association fields below and seed existing citation links. | Compare the unique ID set with the registry. Show pending, audited and held totals. |
| 1b · First examples ✓ | Audit the minimum sources for the three walkthroughs below, including both phases of the house and workshop. | Seven sources and eight dated associations verified. See the [walkthrough handoff](#job-1b-walkthrough-handoff). |
| 1c · Catalog batches ✓ | All 15 batches completed in baseline order. The seven sources from 1b retain their walkthrough reviews. | The [batch log and period counts](#job-1c-checkpoints) cover all 150 records. New registry IDs form a separate batch. |
| 2a · Period definitions ✓ | The registry defines four stops with bilingual coverage and independent source access and reconstruction status. | All four have audited evidence. Existing map, feature and QR links open at c. 1492. |
| 2b · Slider ✓ | The main map offers four labeled stops, a documentary window and a coverage description in Spanish and English. | Chrome verified touch taps and dragging, arrow keys, Home and End, and the localized accessible value. |
| 2c · Navigation ✓ | Map URLs retain the selected period and place. Each place record offers period navigation, linked sources and recovery from coverage gaps. | Reload, Back and Forward restored the Puerta de Elvira selection across documented stops and a gap in desktop and mobile-emulated Chrome. |

Jobs 2a–2b can proceed while 1b–1c are under way. Begin 3a–3b with the first audited examples. Once the common interface works, each content job can use its own completed sources.

### Phase 1 — Account for every source

- [x] Use [the source registry](../data/sources.json) as the bibliographic authority. Seed associations from existing feature citations, the gazetteer and research records. Check every source, including entries with no current feature and every item added by the Friday research briefs.
- [x] For each association record the source ID, represented date or range, place or geographic scope, what the source supports, locator (page, figure, plan, archive signature or repository section), and uncertainty. Keep fieldwork, publication, edition and represented dates distinct. Reuse existing entity and citation identifiers.
- [x] Give each source a disposition: place-specific evidence, area or citywide evidence, contextual or modern reference, research notice, or held with a recorded reason. A source may serve several roles. Record competing interpretations and linked editions. Document a concrete credibility or rights issue for any withheld item.
- [x] All 150 registry IDs have an audited disposition and are discoverable from Sources in the local public build. The per-period report lists the IDs behind each count. A work with multiple associations counts once per period.

### Phase 2 — Build the snapping slider and period navigation

- [x] Extend the [period registry](../data/periods.json) with evidence-backed stops and bilingual coverage descriptions. Keep the publication status of a city reconstruction separate from the availability of public sources for that period.
- [x] Drive [the period selector](../src/components/PeriodSelector.tsx) and the map’s active stop from the ordered registry. Use discrete index steps, visible circa labels and an accessible spoken value. Support touch, arrow keys, Home and End.
- [x] Keep c. 1492 as the default for existing links. Preserve a selected place across stops when it has evidence in both. Otherwise explain the coverage gap, clear stale geometry and offer the stops where the place is documented. Support direct period links and browser back/forward.
- [x] **Done when** a reviewer can traverse the four initial stops on desktop and mobile, reload a shared link, and recover the same period and selection.

### Phase 3 — Put the evidence on the map

| Job | Deliverable | Finish this job when |
| --- | --- | --- |
| 3a · Browse sources ✓ | Open **Fuentes / Sources** below the year slider to search the selected period or all 150 audited works. | Dalmau’s citywide survey is discoverable at c. 1800. The whole catalog includes Román Punzón’s study of fourth- to eighth-century Eliberri with its geographic scope, citation and DOI. |
| 3b · Connect places ✓ | At c. 1100, select Puerta Monaita on the map or search for Bab al-Unaydar. Open a catalog record from the drawer and choose its related place and year. | Returning to Monaita restores the selected gate at c. 1100. Its point marks the surviving entrance. The Eliberri study displays its recorded area in the catalog. |
| 3c · Early defenses ✓ | At c. 1100, search for Placeta de las Escuelas or select its parcel marker. The drawer links both archaeological reports and the cadastral location. | The walkthrough identifies the 8.5 m observed section, explains the eleventh-century attribution, and distinguishes the measured fabric from the inferred course beyond the parcel. |
| 3d · House and workshop ✓ | Open Horno del Vidrio at c. 1492 and switch the selected place to c. 1550. The point moves from the parcel of the Nasrid house’s north portico to the parcel of the Morisco workshop. | The same place ID opens both phases. Two reports document the house phase. Three cover the workshop phase, including two accounts of the same pair of furnaces. |
| 3e · Dalmau's Granada ✓ | At c. 1800, open Dalmau’s 1796 city plan, his 1819 survey of the city and municipal territory, or the 1800–1810 council minutes index. | Each map button opens its own catalog record with dates, geographic scope, and a link to the municipal archive. |
| 3f · Remaining associations, repeatable | Take one audited 1c batch at a time. Expose all its supported associations, including links across periods. If a batch has many places, split again by source ID and place ID. | Check each ID for its public discovery path or documented hold. Mark a multi-period source complete only after checking every supported stop. Log any stop still needed under 3g. |
| 3g · Additional stops, repeatable | Activate one evidence-backed stop per job, using the candidate table above. This can start as soon as its first dated material is ready. | The slider, search, source panel and deep link agree on the date and available places. Recheck any 3f associations waiting on this stop. |
| 3h · Coverage reconciliation ✓ | Compared the source registry and audited associations with the local public build. | All 150 IDs and all 225 links at selectable stops passed. The [status log](#job-3h-coverage-reconciliation) identifies the 12 links awaiting a stop and the affected batches. |

- [ ] Extend [the map](../src/map/MapView.tsx), search and [place drawer](../src/components/FeatureDrawer.tsx). Reuse verified period geometry where available. For newly cited places, distinguish a located excavation or surviving structure, an approximate site and a reconstructed historical extent. Use a labeled area or list entry when the record supports only a neighborhood or city.
- [x] Add a map-accessible Sources panel with selected-period and whole-catalog views. Display source type, represented dates, publication date, citation, link or archive identifier, and related places. Provide reciprocal navigation from sources to the map. Give contextual references and prospective datasets clear labels.
- [x] Complete the three walkthroughs for Placeta de las Escuelas around 1100, the house and workshop around 1492/1550, and Dalmau's Granada around 1800.
- [ ] Process the balance of the audited catalog across all supported stops. Consult reuse terms before reproducing scans or plans.
- [ ] **Done when** every credible source is reachable in the public map interface and each located, dated association is reachable at its corresponding stop. Record separate counts per stop for works, located places and reviewed historical geometries.

### Phase 4 — Reconcile public and internal content

Run **4a** for public/private build boundaries and the existing 1550 review tools, **4b** for ID, chronology and geometry validation, then **4c** for the recurring sync. Use the three checks below respectively. In 4c, replay a previously processed source and exercise one new source to verify deduplication and pending-work reporting.

- [x] **4a · Public evidence and internal review.** The public c. 1550 stop uses audited claims and two documented points. The internal review tools expose the 39 candidate geometries. All 18 prepared records retain their deferred geometry status. See the [build and review checkpoint](#job-4a-build-and-review-checkpoint).
- [x] **4b · Validate IDs, chronology and geometry.** The data check verifies source, place and period references, the historical basis for each selected stop, and publication state for mapped geometry. Regression tests cover publication, reprint and excavation years.
- [x] **4c · Recurring catalog sync.** The Saturday automation matches new findings to registry IDs and reports public additions, outstanding dating and location work, and hold reasons. [Run instructions](../data/README.md#recurring-catalog-sync)
- [x] **Done.** Both builds passed. The coverage report includes the first post-baseline ID, and the public catalog exposes its audited claim at c. 1100.

### Phase 5 — Verify and release the breadth milestone

Run **5a** for automated validation and both builds, **5b** for browser walkthroughs and accessibility, and **5c** for deployment and live verification. Record the tested revision with each result. A job that fixes a failure reruns the affected checks before handing off.

- [x] Run `npm run validate:data`, `npm run periods:check`, `npm test`, `npm run build`, `npm run test:e2e` and `npm run test:e2e:internal`. Update the existing build checks to cover both public evidence and restricted review data.
- [x] Test the three walkthroughs in Spanish and English, keyboard and touch navigation, source filters, deep links, and a place that disappears on a period change. Recheck existing 1492 place links and the five-stop QR pilot.
- [x] Record the preview URL, selectable stops, total catalog size, unique credible sources exposed, per-stop counts, exceptions, and build/test results here. After deployment, repeat the three walkthroughs against the public URL and record the release revision.
- [x] **Complete when** all credible catalog entries reconcile to the public Sources view, all supported stops can be explored in the release build, and the public walkthroughs pass. A full historical reconstruction for every stop can continue after this milestone.

### Job 5a automated release checks

Tested on 3 December 2026 against the working tree based on `0b20f1e6d22cda606c2921a83ead14058ea3e9ce`, including the uncommitted atlas data, interface and tests. The build fingerprints below identify the two local artifacts used by Playwright.

| Build | SHA-256 |
|---|---|
| Public (`dist`) | `25d74561daf9cacff4dfbaaceb3aeab08c35b6fcb30bab7dd36e783497d7e8eb` |
| Internal (`dist-internal`) | `f47cc0db792fc13fbf6977efdcf85a8fbe5af14c787359516fa583a73ae2dd2d` |

To reproduce a fingerprint, sort files by their slash-separated relative paths. For each file, feed its UTF-8 path, a NUL byte and its raw SHA-256 digest into a single SHA-256 hash.

- Data validation and period compatibility passed for 151 sources, 175 audited associations, five selectable periods and 58 verified c. 1492 geometries. Lint and all 122 unit tests passed.
- Both builds matched every compiled catalog record to its audited evidence, including the assigned stops, places, claims, locators and uncertainty. The public build also passed the restricted-data checks and the five QR checks. The internal build contained all 39 review geometries. Its JavaScript totaled 2,712,468 bytes, including 287,669 bytes of private data, within both budgets.
- The public Playwright suite passed 98 cases across desktop Chromium and mobile WebKit with one worker. The two opt-in map-count cases also passed under `npm run sources:reconcile -- --grep "reconciles mapped places" --workers=1`. Each browser matched the whole public catalog and each selectable year's claims to the ledger. The catalog tests use a local basemap fixture.
- The internal Playwright suite passed seven cases across desktop Chromium and mobile WebKit. Three detailed review cases run on Chromium only. Both engines exercised the internal banner and the Madraza review point. CI now runs the builds and browser tests for both editions.
- Mobile WebKit exposed lost focus on closing Sources, a hidden year control when reopening a place, and an overlay covering the centered map point. The eight public cases that exposed these issues passed after the fixes.

### Job 5b bilingual walkthroughs and accessibility

The local public build tested on 3 December 2026 includes the uncommitted changes on `0b20f1e6d22cda606c2921a83ead14058ea3e9ce`. Its SHA-256 fingerprint is `25cc81b9654bb5862ecd8ab127fc73fd99622a05f5e092290bb07b4c23a0bf25`, calculated as in Job 5a.

| Walkthrough | What the visitor checks in Spanish and English |
|---|---|
| Placeta de las Escuelas, c. 1100 | Find the excavated parcel, distinguish the measured 8.5 m of wall from its inferred continuation and follow both reports back to the place. Switch to c. 1492 to see the coverage gap, then return to the documented stop and reopen the parcel from the map. |
| Horno del Vidrio, c. 1492 and c. 1550 | Follow Espino 1 from the Nasrid house to the Morisco workshop. The place retains its ID while its parcel, description and citations change. Both workshop reports describe the same pair of furnaces. Reload and browser history restore the selected phase. |
| Dalmau’s Granada, c. 1800 | Open the 1796 city survey, the 1819 territorial survey and the council minutes index. Each opens its own citation, date, scope and archive link. Closing Sources returns focus to the record’s map button. |

With the normal basemap loaded, desktop Chromium completed the house-to-workshop citation path using Tab, Enter, the arrow keys and Escape. Mobile WebKit with the emulated iPhone 13 profile opened the territorial survey by touch and returned to its map button. The whole-page axe scan reported zero violations on both. Visual checks covered the map, excavation drawer and archive catalog. Physical-device and screen-reader behavior remain unverified.

The walkthroughs led to three fixes. The historical and pilot panels now use markup that supports their dialog role. Basemap attribution links have a visible underline. When a place has no evidence in the selected year, the drawer retains the translated excavation name and offers a route back to a documented year.

All 58 legacy feature links opened at c. 1492 in both browsers. Each of the five pilot place URLs survived reload and led to its original c. 1492 record. The public build verifier checked the five shipped QR SVGs against their canonical destinations. The selected-period and whole-catalog filters, the slider’s spoken year, deep links and browser history also passed.

The five public Playwright files passed 94 cases. Their two opt-in map-count cases passed separately. All 122 unit tests and lint on the changed code passed. The internal build (`e8cfb9690951f7cc663857da344380b449259fe1d3fefa0a321811fef2614e17`) passed its seven browser cases, with three detailed review cases configured for Chromium only.

Run these commands to repeat the checks against a fresh public build.

```sh
npm run build
npm run test:e2e -- e2e/place-source-navigation.spec.ts e2e/source-catalog.spec.ts e2e/period-navigation.spec.ts e2e/period-slider.spec.ts e2e/m7.spec.ts --workers=1
npm run sources:reconcile -- --grep "reconciles mapped places" --workers=1
```

### Job 5c public release

The public atlas lives on [GitHub Pages](https://aztlon.github.io/granada-historica/). To preview the working tree locally, run `npm run dev` and open the [development map](http://localhost:5173/granada-historica/).

On 3 December 2026, GitHub Pages deployed revision `4cc99b3931d25a52c7ffabf237d97e9d1ead0150`. The release workflow passed lint, historical validation, all 122 unit tests, the public build checks and the post-deployment checks for the five pilot destinations. [Release commit](https://github.com/Aztlon/granada-historica/commit/4cc99b3931d25a52c7ffabf237d97e9d1ead0150) · [Pages deployment](https://github.com/Aztlon/granada-historica/actions/runs/47151435494)

All 16 live browser checks passed. Both browsers completed Escuelas, the house-to-workshop transition and the Dalmau archive walkthrough in Spanish and English. Each browser also matched every catalog ID and its claims to the ledger for the whole catalog and each selectable year, and checked the number of places in each map layer.

GitHub CI also passed on the release revision. It recorded 118 passing public browser cases and seven passing internal cases. The two opt-in map-count cases ran in the live suite. Three detailed internal cases run on Chromium only. [CI run](https://github.com/Aztlon/granada-historica/actions/runs/47151435380)

| Selectable year | Distinct works | Places named by the sources | Source–place links | Places on the map | Reviewed geometries |
|---|---:|---:|---:|---:|---:|
| c. 1100 | 17 | 16 | 29 | 2 | 0 |
| c. 1492 | 74 | 59 | 124 | 59 | 58 |
| c. 1550 | 56 | 45 | 66 | 2 | 0 |
| c. 1800 | 5 | 2 | 2 | 0 | 0 |
| c. 1850 | 9 | 5 | 5 | 4 | 0 |

The registry contains 151 distinct audited works, 175 evidence associations, zero pending works and zero holds. A work can count at several stops. Of the 151 works, 117 have evidence for a selectable stop and 34 are available only in the whole catalog. Twenty of those 34 have no assigned stop. The catalog also covers c. 1600 (9 works), c. 1900 (6) and c. 1940 (10). Twelve dated source–place links await those stops.

The nine period-specific reference points identify documented sites. All 58 reviewed reconstruction geometries belong to c. 1492. At c. 1800, the map opens the dated archive records for the city and its territory. The 39 candidate geometries for c. 1550 remain in the internal review build.

Repeat the production walkthroughs with `npm run test:e2e:live`. The checks use the deployed site and its normal basemap in desktop Chromium and mobile WebKit. Entry points are [Placeta de las Escuelas around 1100](https://aztlon.github.io/granada-historica/?period=c1100&feature=site.placeta-escuelas-1), [the Nasrid house around 1492](https://aztlon.github.io/granada-historica/?period=c1492&feature=site.horno-del-vidrio), [the workshop around 1550](https://aztlon.github.io/granada-historica/?period=c1550&feature=site.horno-del-vidrio) and [Dalmau’s Granada around 1800](https://aztlon.github.io/granada-historica/?period=c1800).

## Job 1b walkthrough handoff

These are reading and geographic associations for jobs 3c–3e. The [coverage ledger](../data/research/source-coverage.json) stores the Spanish claims, source locators, scope and uncertainty. Use the source IDs in the status log to retrieve each review with `npm run sources:coverage -- <source-id>`.

| Stop | What the example can show | Limit to carry into the interface |
| --- | --- | --- |
| c. 1100 | Both Escuelas reports associate the wall at Placeta de las Escuelas 1 with the eleventh-century enclosure. The earlier intervention describes its relationship to the adjoining tower. | Locate the observation at the parcel. The existing enclosure ID gives context for the segment. |
| c. 1492 | TABULA 36721, § IV.2, zones A and B, relates the north portico at Horno del Vidrio 14 and parts of the south and east wings at Espino 1 to one Andalusi dwelling. | The Nasrid-phase attribution supports this stop. Room use in the individual year remains uncertain. |
| c. 1550 | At Monte de Piedad 7–9, TABULA 36721 and 36722 describe the same pair of furnaces and their workshop. The excavation distinguishes earlier domestic fabric. | Label the workshop as sixteenth-century. Its precise years of operation are unknown. The shared Axares ID denotes the neighborhood; preserve the individual addresses for both stops. |
| c. 1800 | AMGR register 3 describes the 1796 city survey. Register 6 describes the 1819 survey of the city and its municipal territory, including the pagos. | Display both dates and geographic extents. Use the archive records for discovery; registering an overlay requires a separate spatial check. |

## Status log

### Job 1c checkpoints

The audit recorded 172 associations across 150 catalog records. Of those records, 130 support at least one candidate stop. The other 20 remain available for the whole-catalog Sources view in Job 3a. They include present-day survey controls, research announcements and evidence with broader or different dates, such as the fourth- to eighth-century Eliberri study.

| Candidate circa year | 1100 | 1492 | 1550 | 1600 | 1800 | 1850 | 1900 | 1940 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Distinct catalog records | 16 | 74 | 56 | 9 | 5 | 9 | 6 | 10 |

A record counts once at each applicable stop. Distinct editions and overlapping excavation reports retain their own catalog IDs. The source locator identifies the basis for each claim, which can be a published passage, abstract or archive description. Map the specific place, dates and limits recorded there. For example, show the 1795 Vico impression at c. 1600 and the proposed 1889 waterworks at c. 1900 with their project status.

Each name below is a registry ID with the common `source.` prefix omitted. The ledger contains the review and locator for each ID. Batch checks include the seven completed walkthrough reviews.

| Batch | Baseline source IDs in order | Check |
| --- | --- | --- |
| 01 | `alhambra-history`, `alhambra-urban-structure`, `ugr-madraza`, `granada-water-culture`, `granada-carrera-darro`, `granada-darro-vault`, `junta-darro-reyes-catolicos`, `granada-pepri-islamic-city`, `granada-centre-plan`, `junta-western-wall-2006` | Verified · 10 newly audited |
| 02 | `junta-gran-capitan-2015`, `alhambra-fortified-city-guide`, `alhambra-gates`, `alhambra-arms-gate`, `alhambra-generalife`, `alhambra-plan-director-landscape`, `granada-ziri-wall`, `granada-albaicin-nasrid-wall`, `granada-albaicin-wall-route`, `granada-elvira-gate` | Verified · 10 newly audited |
| 03 | `granada-puerta-granadas`, `alhambra-bib-rambla-gate`, `ugr-abbas-defences`, `dera-hydrology`, `dera-protected-heritage`, `pnoa-andalucia-2022`, `openstreetmap`, `granada-sagrario`, `granada-salvador`, `granada-tableros-cadi` | Verified · 10 newly audited |
| 04 | `granada-alcaiceria`, `alhambra-corral-carbon`, `alhambra-maristan`, `alhambra-banuelo`, `granada-pgom-urban-history`, `granada-casa-zafra`, `granada-realejo-jewish`, `granada-cuarto-real`, `junta-belen-2008`, `junta-honda-realejo-2004` | Verified · 10 newly audited |
| 05 | `junta-camino-cementerio-2014`, `ugr-vico-2023`, `junta-porteria-santo-domingo-2012`, `junta-cuesta-pescado-2023`, `junta-aguado-2009`, `junta-hoteles-belen-2020`, `junta-mesones-2010`, `junta-san-miguel-alto-2005`, `ujaen-water-route-2025`, `alhambra-real-acequia` | Verified · 10 newly audited |
| 06 | `alhambra-real-acequia-2023`, `ugr-puente-carbon`, `alhambra-torre-agua`, `junta-monaita-wall-2000`, `junta-carmen-negro-2005`, `garrido-alfareros-2024`, `junta-cuesta-realejo-2004`, `patronato-gomerez-2022`, `ugr-urban-transformation`, `ugr-renaissance-architecture` | Verified · 10 newly audited |
| 07 | `granada-hospital-real`, `granada-lonja-mercaderes`, `granada-cathedral`, `junta-granada-tourism-plan`, `granada-chancilleria`, `granada-san-jeronimo`, `granada-santa-cruz-real`, `granada-san-matias`, `granada-san-juan-reyes`, `granada-san-cristobal` | Verified · 10 newly audited |
| 08 | `granada-san-jose`, `granada-san-miguel-bajo`, `granada-san-luis`, `granada-bib-rambla-square`, `granada-campo-principe`, `alhambra-charles-v-palace`, `alhambra-puerta-granadas-study`, `granada-archive-cathedral-1521`, `royal-chapel-history`, `ugr-aljama-mosque-2004` | Verified · 10 newly audited |
| 09 | `ugr-old-university-building-1975`, `ugr-history-timeline`, `alhambra-maristan-mint-2023`, `granada-casa-castril`, `granada-casa-tiros`, `alhambra-machuca-imperial-works`, `granada-archive-cabildo-index`, `ugr-habices-vega-1981`, `ugr-water-ordinances-2022`, `granada-monaita` | Verified · 10 newly audited |
| 10 | `granada-fajalauza`, `junta-fajalauza-2008`, `granada-mauror-gate`, `granada-calle-elvira`, `ugr-generalife-christian-2017`, `csic-banuelo-2021`, `alhambra-arrabal-study-2022`, `ugr-cadi-ordinances-2025`, `junta-placeta-escuelas-2011`, `alhambra-casa-girones-2018` | Verified · 9 newly audited |
| 11 | `laurel-alta-boqueron`, `placeta-escuelas-demolicion`, `telefonica-coracha`, `cuarto-real-fase-3`, `emasagra-boqueron`, `vilchez-bab-jandaq`, `maravillas-prensa`, `akef-almunias`, `sanchez-comares-leones`, `horno-vidrio-espino` | Verified · 8 newly audited |
| 12 | `monte-piedad-hornos`, `san-buenavista-reyes`, `orihuela-san-buenaventura`, `san-juan-reyes-39`, `lindez-banuelo`, `ben-khnou-casa-nazari`, `hazar-imar`, `lopez-bravo-paisaje-hidrico`, `tobias-paisaje-biocultural`, `guardiola-casas-albayzin` | Verified · 9 newly audited |
| 13 | `zhang-alhambra`, `junta-alcazaba-emergencia`, `alhambra-gemelo-digital`, `junta-alamedas-2023`, `museo-brasero-maravillas`, `eea-alberca-rota-2026`, `csic-convenio-almunias`, `junta-horno-vidrio-2009`, `roman-eliberri`, `seco-granada-nazari` | Verified · 9 newly audited |
| 14 | `garrido-padrones-misa`, `amgr-cartografia-1-1613`, `amgr-cartografia-2-1795`, `amgr-cartografia-3-1796`, `amgr-cartografia-6-1819`, `amgr-cartografia-7-1831`, `amgr-cartografia-8-1845`, `amgr-cartografia-9-1853`, `amgr-cartografia-10-1872`, `amgr-cartografia-11-1889` | Verified · 8 newly audited |
| 15 | `amgr-cartografia-12-1909`, `amgr-cartografia-15-1911`, `amgr-cartografia-17-1932`, `amgr-cartografia-21-1936`, `amgr-cartografia-22-1936`, `amgr-cartografia-23-1940`, `amgr-cartografia-24-1942`, `amgr-cartografia-25-1942`, `amgr-cartografia-26-1942`, `amgr-cartografia-28-1898` | Verified · 10 newly audited |

### Job 3f checkpoints

#### Batch 01

The [browser checks](../e2e/source-batch.spec.ts) search by stable source ID in the whole catalog, check each association’s date, scope and locator, then follow each public place link and return to the same source from the place drawer. IDs below share the `source.` prefix.

| Source ID | Public discovery path | Follow-up |
| --- | --- | --- |
| `alhambra-history` | c. 1492 and c. 1550 → Alhambra. The c. 1550 record documents its use as a royal residence. | The c. 1550 evidence describes the complex as a whole. Its historical outline remains under review. |
| `alhambra-urban-structure` | c. 1492 → Alhambra and its perimeter wall. | The record describes the sectors of the palatine city. |
| `ugr-madraza` | c. 1492 → Madraza Yusufiyya. At c. 1550, search for Cabildo or city council, or select the building marker. Both stops link to the UGR record. | The 1722–1729 remodeling is available in the whole catalog. It falls outside the current stops. |
| `granada-water-culture` | c. 1492 → Darro and Genil. | The source describes the medieval water system at catchment scale. |
| `granada-carrera-darro` | Whole catalog → modern reference for the Darro corridor, its crossings and the visible river. | Present-day reference. |
| `granada-darro-vault` | Whole catalog → modern reference for the covered Darro from Plaza Nueva to the Genil. | Dating individual sections requires records of the works. |
| `junta-darro-reyes-catolicos` | c. 1850 → Darro vault at Reyes Católicos 23 (`water.darro`). | The marker locates the modern street address. The excavation report describes the relationship between the vault and the later façade foundation. |
| `granada-pepri-islamic-city` | c. 1492 → Albaicín, lower medina and late Nasrid urban extent. | The record describes a synthesis of the city’s layout. |
| `granada-centre-plan` | c. 1492 → Garnata al-Yahud, the potters’ quarter and lower medina. c. 1850 → the rebuilt Alcaicería (`commerce.alcaiceria`). | The parcel at 1 Calle Alcaicería locates the market. The rebuilt shops’ historical extent remains uncertain. |
| `junta-western-wall-2006` | c. 1492 → the lower city wall and lower medina. | The proposed route connects separate observations. |

### Job 3g checkpoints

| Stop | Sources and map coverage | Dating and location |
| --- | --- | --- |
| c. 1850 | Nine audited works. The plan button opens José Contreras’s 1853 survey. The four map points are the Alcaicería, the Darro vault at Reyes Católicos 23, Bib-Rambla and Santa Cruz la Real. The Alhambra landscape study is available as contextual evidence. | The 1831–1872 window spans the earliest and latest dated city plans in this group. Each point links to the present-day cadastral address used to locate the observation. The stop has no reconstructed footprints. |

The [excavation report](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/33590) identifies Reyes Católicos 23 and gives the abbreviated parcel number 70-47-6-07. The [current cadastral record](https://ovc.catastro.meh.es/ovcservweb/OVCSWLocalizacionRC/OVCCoordenadas.asmx/Consulta_CPMRC?Provincia=Granada&Municipio=Granada&SRS=EPSG:4326&RC=7047606VG4174F) assigns No. 23 to 7047606VG4174F. The marker uses the present street address. The precise excavation trench and historical river alignment remain unmapped.

The ledger now distinguishes the 1843 fire at Bib-Rambla, the 1879 fire at the Casa de los Miradores, and the 1942 installation of the fountain. The catalog has 174 associations across the same 150 works. The [municipal account of Bib-Rambla](https://turismo.granada.org/es/monumento/calle-emblematica/plaza-bib-rambla) supplies the dates.

### Job 3h coverage reconciliation

The whole catalog exposes all 150 registered works and all 174 audited associations. Of the 150 works, 116 occur at one or more selectable stops. The whole catalog is the discovery path for the other 34 works. Fourteen have evidence dated only to future stops, and 20 have no assigned stop. A work can count at several stops.

| Selectable stop | Works | Places named by audited sources | Distinct source–place links | Places on map layer | Reviewed historical geometries |
| --- | ---: | ---: | ---: | ---: | ---: |
| c. 1100 | 16 | 16 | 28 | 2 | 0 |
| c. 1492 | 74 | 59 | 124 | 59 | 58 |
| c. 1550 | 56 | 45 | 66 | 2 | 0 |
| c. 1800 | 5 | 2 | 2 | 0 | 0 |
| c. 1850 | 9 | 5 | 5 | 4 | 0 |

Each link counts a unique source ID and place ID at that stop. A visitor can open a dated place record even when its location has no public geometry. At c. 1800 the two place records accompany the archive material. At c. 1492, 51 place IDs appear in both the audited links and the map layer. The layer includes 58 reviewed geometries and one excavation parcel marker.

#### Records to recheck when each stop opens

The three candidate stops account for the remaining 12 of 237 dated source–place links. The works and their claims are already readable in the whole catalog. Reopen the following batch entries under 3f when 3g activates the corresponding stop. Source IDs in both tables below share the `source.` prefix.

| Candidate | 1c batch | Source ID | Place IDs awaiting the stop |
| --- | --- | --- | --- |
| c. 1600 | 05 | `ugr-vico-2023` | `quarter.antequeruela`, `route.elvira-axis`, `walls.albaicin-north` |
| c. 1600 | 06 | `ugr-renaissance-architecture` | `religious.cathedral-granada` |
| c. 1600 | 07 | `granada-chancilleria` | `civic.real-chancilleria` |
| c. 1600 | 08 | `alhambra-puerta-granadas-study` | `gate.puerta-granadas` |
| c. 1600 | 08 | `ugr-aljama-mosque-2004` | `religious.medina-great-mosque` |
| c. 1600 | 09 | `alhambra-maristan-mint-2023` | `civic.maristan` |
| c. 1900 | 03 | `alhambra-bib-rambla-gate` | `gate.bib-rambla` |
| c. 1900 | 08 | `granada-bib-rambla-square` | `urban.plaza-bib-rambla` |
| c. 1940 | 08 | `granada-bib-rambla-square` | `urban.plaza-bib-rambla` |
| c. 1940 | 10 | `csic-banuelo-2021` | `water.banuelo` |

The following dated records have no individual place ID in the ledger. Verify their inclusion in the selected-period Sources filter when each stop opens.

| Candidate | 1c batch | Source IDs awaiting the period filter |
| --- | --- | --- |
| c. 1600 | 09, 14 | `granada-archive-cabildo-index`, `amgr-cartografia-1-1613`, `amgr-cartografia-2-1795` |
| c. 1900 | 14, 15 | `amgr-cartografia-11-1889`, `amgr-cartografia-12-1909`, `amgr-cartografia-15-1911`, `amgr-cartografia-28-1898` |
| c. 1940 | 10, 15 | `alhambra-casa-girones-2018`, `amgr-cartografia-17-1932`, `amgr-cartografia-21-1936`, `amgr-cartografia-22-1936`, `amgr-cartografia-23-1940`, `amgr-cartografia-24-1942`, `amgr-cartografia-25-1942`, `amgr-cartografia-26-1942` |

To repeat the reconciliation, run `npm run build` followed by `npm run sources:reconcile`. The browser checks compare exact catalog membership and claims, open each source by ID, follow its public place links in both directions, and compare the Layers totals with published geometry and located sites. The output lists outstanding source IDs by stop and batch.

### Job 4a build and review checkpoint

| c. 1550 material | Current state | Where to check |
| --- | --- | --- |
| Public evidence | 56 works document 45 named places. The Madraza and the glass workshop have public reference points. | At c. 1550, open Sources or select either point. The Palace of Charles V links to its construction chronology. Casa de Castril links to the municipal record and states the uncertainty about its phase. |
| Candidate geometries | All 39 retain research publication status and an `in_review` geometry audit. All six specialist sign-offs are pending. Of these places, 31 also have independently audited c. 1550 source associations. | In the internal build, open the Palace of Charles V for its representation, sources, and phase limits. The Madraza opens the internal review record for the same place ID. |
| Prepared text with deferred geometry | All 18 retain `content_ready_geometry_deferred`. Four have separate public c. 1550 associations: the Arrabal gate, Casa de Castril, Casa de los Tiros and Generalife. | Read their cited claims in the public Sources panel. The prepared bilingual review text stays in the research files. |

`npm run build` verifies the public output even when the internal flag is set in the environment. `npm run build:internal` verifies the separate candidate chunk and its size budget. Desktop and mobile-emulated Chrome passed six public checks and ten internal review checks. The public build also rejected a direct client import, a renamed copy of the geometry audit, and a deferred Spanish review summary embedded in a test asset. [Internal review guide](M10-4-INTERNAL-COMPARISON.md)

### Handoff

| Date | State | Evidence |
| --- | --- | --- |
| 3 December 2026 | Plan recorded. Implementation pending. | 150 local catalog entries. The public atlas represents c. 1492. The internal selector compares c. 1492 and c. 1550. |
| 3 December 2026 | 1a · Baseline captured | `data/research/source-coverage.json` contains all 150 unique IDs, from `source.alhambra-history` to `source.amgr-cartografia-28-1898`. Exact ordered comparison passed. Next check: trace seed references back to their records. |
| 3 December 2026 | 1a · Complete | [Ledger](../data/research/source-coverage.json) and [report instructions](../data/README.md#source-coverage-inventory). All 3,058 seed links resolved to their source IDs across 31 files. 99 sources have links and 51 have none. Audit totals are 150 pending, 0 audited, 0 held. Data validation passed. |
| 3 December 2026 | 1b · Audit in progress | In order, under the `source.` prefix: `placeta-escuelas-demolicion`, `junta-placeta-escuelas-2011`, `junta-horno-vidrio-2009`, `horno-vidrio-espino`, `monte-piedad-hornos`, `amgr-cartografia-3-1796`, `amgr-cartografia-6-1819`. First check: verify the two wall reports against the original records. |
| 3 December 2026 | 1b · Excavation records saved | The ledger records the observed wall and the parcel-specific house and workshop phases. The coverage command resolved the wall review. Next source: `source.amgr-cartografia-3-1796`. |
| 3 December 2026 | 1b · Complete | Seven audited, 143 pending, zero held. Checked all eight associations for locators, dates, scope and uncertainty; all supplied place IDs resolve. Coverage report and data validation passed. |
| 3 December 2026 | 1c · Complete | 143 newly audited and seven carried forward. Zero pending and zero held. Checked all 150 IDs against registry order, all supplied place IDs against entities and research candidates, and each per-stop source list against the ledger. Data validation, period compatibility and all 107 unit tests passed. |
| 3 December 2026 | 2a · Complete | The four stops load in chronological order. The c. 1100 window covers the eleventh century (1001–1100). The c. 1800 window spans Dalmau’s two surveys (1796–1819). Chrome opened the map, the Elvira feature link and the English Bibarrambla QR destination at c. 1492. Coverage, lint, all 108 unit tests and both builds passed. Bundling compact GeoJSON kept the internal build within its existing size budget. |
| 3 December 2026 | 2b · Complete | Main map opens at c. 1492. Switching stops updates the selected year, window, coverage and historical layers in place. The private c. 1550 comparison remains available in the internal build. All 109 unit tests, 24 public and four internal Chrome browser checks, lint and both builds passed. Touch was emulated at a 360-pixel viewport. [Slider regression tests](../e2e/period-slider.spec.ts) cover both languages. |
| 3 December 2026 | 2c · Complete | Open `?period=c1100&feature=gate.elvira&lang=es` on the map. Switch to c. 1800 to see the local coverage gap and return to c. 1100 or 1492. Reload, Back, Forward, touch-drag history and dated QR links passed in desktop and mobile-emulated Chrome. Both builds, data validation, lint, 109 unit tests and 37 browser checks passed. [Navigation regression tests](../e2e/period-navigation.spec.ts) |
| 3 December 2026 | 3a · Complete | In desktop and mobile-emulated Chrome, the catalog matched all 150 audited IDs and the exact lists for c. 1100 (16), 1492 (74), 1550 (56) and 1800 (5). Checked Dalmau’s archive record, the Eliberri study and the two dated building phases of the Chancillería. Both builds, lint, 109 unit tests and 37 browser checks passed. [Catalog browser checks](../e2e/source-catalog.spec.ts) |
| 3 December 2026 | 3b · Complete | At c. 1100 the audited municipal record and verified point for the surviving Puerta Monaita support one public map marker. Desktop and mobile-emulated Chrome checked map clicks, alias search, place → source → place, keyboard dismissal, reload and selection of c. 1100 from the whole catalog at c. 1800. [Place and source browser checks](../e2e/place-source-navigation.spec.ts) |
| 3 December 2026 | 3c · Complete | At c. 1100, `site.placeta-escuelas-1` marks the cadastral reference point for parcel `7552005VG4175B`. TABULA 6426 (§§2.2–3) records the wall measurements and dating. TABULA 36925 records the 2025 demolition monitoring. Both catalog records link back to the parcel and to the wider enclosure. Desktop and mobile-emulated Chrome checked map selection, search, both source round trips, reload and the coverage gap at c. 1492. |
| 3 December 2026 | 3d · Complete | `site.horno-del-vidrio` links the north portico at Horno del Vidrio 14 and the house wings at Espino 1 (c. 1492) with the furnace room at Monte de Piedad 7–9 (c. 1550). Each stop marks a cadastral reference point for the relevant parcel. TABULA 5402 and 36721 cover both phases. TABULA 36722 also covers the workshop. Its exact operating years remain open. [Walkthrough checks](../e2e/place-source-navigation.spec.ts) |
| 3 December 2026 | 3e · Complete | The c. 1800 map opens AMGR register 3 (1796 city plan), register 6 (1819 city and municipal territory, including the pagos), and the council minutes index for 1800–1810. The surveys are accessible through their archive records. Overlay reuse and alignment remain unresolved. [Walkthrough checks](../e2e/source-catalog.spec.ts) |
| 3 December 2026 | 3f · Batch 01 checked | [Ten source records and 14 associations](#batch-01) verified in desktop and mobile-emulated Chrome. The seven c. 1492 associations have 14 source–place links. Both c. 1550 associations link to their places. The public c. 1550 map now has two points, the Madraza and the glass workshop. Three associations have no assigned stop. Two further associations await the c. 1850 stop under 3g. |
| 3 December 2026 | 3f · Batch 02 next | Begin with `source.junta-gran-capitan-2015` and finish with `source.granada-elvira-gate`. Both batch 01 c. 1850 checks are recorded below. |
| 3 December 2026 | 3g · c. 1850 complete | The fifth slider stop opens nine sources and four searchable markers. Desktop and mobile-emulated Chrome checked the two pending batch 01 source–place round trips, the 1853 plan, map selection, and reloading a shared place link. The [checkpoint](#job-3g-checkpoints) records the dating and parcel limits. Both builds passed. The internal JavaScript bundle uses 2,749,701 of its 2,750,000-byte budget. |
| 3 December 2026 | 3g · Remaining stops | c. 1600, c. 1900 and c. 1940 remain candidates for separate runs. The c. 1600 handoff starts with Vico’s city view and the dates of its individual editions. |
| 3 December 2026 | 3h · Complete for the five selectable stops | Desktop Chrome opened all 150 registered sources and checked all 174 associations and 225 dated source–place links. Desktop and mobile-emulated Chrome matched the catalog filters and Layers totals. Zero missing IDs or broken links at these stops. Phase 3 remains open for c. 1600 (8 links), c. 1900 (2) and c. 1940 (2). Resume 3g with c. 1600 and recheck the [listed records](#records-to-recheck-when-each-stop-opens). |
| 3 December 2026 | 4a · Complete | Both builds passed. The [checkpoint](#job-4a-build-and-review-checkpoint) records the public evidence, internal candidate and deferred geometry counts. Next in Phase 4 is 4b, validation of IDs, chronology and geometry publication state. |
| 3 December 2026 | 4b · Complete | Validated 150 sources and 174 associations. All 148 assigned associations have a historical basis; 16 give a reason for context outside a stop's window. The other 26 have no assigned stop. Provisional validation windows are 1587–1613 for c. 1600, 1879–1911 for c. 1900 and 1930–1942 for c. 1940. Checked 58 public reconstruction geometries, nine period-specific reference points and 39 internal candidate geometries. Both builds, data validation, lint, 118 unit tests and four desktop/mobile Chrome checks passed. Next is 4c, the recurring catalog sync. |
| 3 December 2026 | 4c · Complete | Updated the existing Saturday sync. Replaying the 2025 water study by DOI returned `source.ujaen-water-route-2025`. The independently located [Trillo article](https://doi.org/10.21071/meridies.vi10.11794) entered as pending, then appeared under `source.trillo-aynadamar-2012` at c. 1100 with a reciprocal link to `water.acequia-aynadamar`. Replaying both works produced zero additions. Coverage is 151 audited works and 175 associations. The sync lists four dating and nine location follow-ups, zero pending works and zero holds. Both builds, lint, 122 unit tests and six desktop/mobile Chrome checks passed. Next is 5a, release validation. |
| 3 December 2026 | 5a · Complete | [Automated release checks](#job-5a-automated-release-checks) passed for both builds on the working tree based on `0b20f1e`. Next is 5b, the bilingual walkthrough and accessibility review. |
| 3 December 2026 | 5b · Complete | [Bilingual walkthroughs and accessibility](#job-5b-bilingual-walkthroughs-and-accessibility) passed on the local release build. Next is 5c, deployment and live verification. |
| 3 December 2026 | 5c · Complete | [Public release](#job-5c-public-release) at `4cc99b3`. All 16 live checks passed. The five-stop breadth milestone is complete. |
