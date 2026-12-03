# Multi-period atlas delivery plan

## Current implementation queue

[Phase 8 · City-scale coverage and period names](PHASE-8-CITY-COVERAGE.md) starts with short period names and the shared Alhambra precinct, then repairs the rivers and fills in the districts of c. 1850. Its city-scale reviews carry forward the Phase 7 comparison.

**Job 7c2 brought c. 1800 to 15 places. Job 7c3 brought c. 1850 to 19 places. Job 7c4 brought c. 1550 to 56 places, completing the first C round. Job 7q2 verified all five stops. Job 7c6 mapped the lower town, Fajalauza Gate and an adjoining curtain at c. 1800. Job 7c7 mapped the rebuilt lower-town core, Justice Gate and its adjoining curtain at c. 1850. Job 7c5 added the lower-town congregational mosque at c. 1100. Job 7c8 documented the closure of the Realejo cemetery by c. 1550. Phase 8 carries the five-stop comparison forward. [Comparison and second C round](PHASE-7-PERIOD-GEOMETRY.md#job-7q2-five-stop-comparison)** All 20 A assignments and all 27 original B assignments now have public geometry. Job 7c1 brought the c. 1100 map to 20 places with a canal reach and a river crossing approach. Phase 7 uses the breadth and confidence scale of c. 1492 as its reference across all four non-1492 stops. [Phase 7 job list and evidence](PHASE-7-PERIOD-GEOMETRY.md)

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

## Phase 6 — Map the same city across the five slider years

**Phase 6 is implemented locally as of 3 December 2026.** Job 6d added 38 dated geometries and reviewed all 272 entries in the continuity register. The five stops now have 13, 59, 15, 12 and 16 mapped places. [Job 6d results and outstanding questions](#job-6d-comparison-and-expansion)

| Stop | Public mapped places at 5c | Existing c. 1492 features named in audited sources for this stop | First spatial review |
| --- | ---: | ---: | --- |
| c. 1100 | 2 | 15 | Start at Monaita and the Alcazaba Qadima. Establish which defensive stretches can be located and how far evidence supports the early enclosure. Check the Aynadamar watercourse separately by reach. |
| c. 1550 | 2 | 22 | Inspect the 39 internal candidate shapes alongside the published evidence. Prioritize a surviving water route and a building or precinct whose use or outline changed. Record the applicable M10.5 review decision for each candidate. |
| c. 1800 | 0 | 0 | Use Dalmau’s 1796 city survey to identify the Darro corridor, Bib-Rambla and adjacent blocks. Record the sheet, map alignment and identifiable bounds. The 1819 territorial survey is a separate witness. |
| c. 1850 | 4 | 3 | Use the 1853 Contreras plan around the same corridor. Check the Alcaicería and square after the 1843 fire, and distinguish completed Darro works from planned or later works. |

The third column counts distinct IDs in the three c. 1492 GeoJSON files that also occur in a reviewed source association naming the target stop and place. It measures where the catalog already gives us a research lead. Citywide sources can support many further places after examination. A mention alone establishes neither survival nor the location of an edge. [Coverage ledger](../data/research/source-coverage.json) · [Published geometry](../data/periods/c1492)

| Job | Deliverable | Acceptance |
| --- | --- | --- |
| 6a · Inventory continuity ✓ | Seed a place-by-year register from the 58 c. 1492 features × four other stops (232 decisions to track). Match by stable ID, link existing c. 1550 candidates, and include missing places such as the square at Bib-Rambla. Record evidence of existence separately from evidence of extent. Queue unknowns alongside the source to examine next. | [Register and first batches](#job-6a-continuity-register). All 58 IDs have four entries. |
| 6b · Load approved shapes for every stop ✓ | Extend the public map, layer counts, search and drawer to read period geometry by stable ID. A dated record may reference an approved identical shape with a cited continuity decision, or supply revised coordinates and dated names and uses. Merge reference markers by ID. | [Public period states and verification](#job-6b-public-period-states). |
| 6c1–6c4 · First spatial batch at each stop ✓ | Four places reviewed at each of c. 1100, 1550, 1800 and 1850. | The job records below give source locators, date, geometry, confidence, registration checks and outstanding limits for each batch. |
| 6d · Compare and expand ✓ | Compared five stops at fixed city and neighborhood views and reviewed water, defenses, urban districts, buildings and markets. | [Shape counts, screenshots, place comparisons and outstanding decisions](#job-6d-comparison-and-expansion). |

**Bib-Rambla walkthrough.** Track the square (`urban.plaza-bib-rambla`), gate (`gate.bib-rambla`) and neighborhood (`quarter.ramla`) separately. The municipal account describes an enlargement of the square in 1501 and a change after the Alcaicería fire in 1843. Seek dated evidence for its pre-enlargement bounds, then compare the square on the 1796 and 1853 surveys. Where only its existence and general location are supported, the drawer can say “La plaza está documentada en este periodo. Sus límites aún no se han reconstruido.” [Municipal history of the square](https://turismo.granada.org/es/monumento/calle-emblematica/plaza-bib-rambla)

### Job 6a continuity register

The [research register](../data/research/continuity-register.json) contains 232 comparisons for the published c. 1492 reconstruction and 31 entries for 24 additional places. The latter include dated places from the source catalog, all remaining c. 1550 candidate geometries and the square at Bib-Rambla. The square has a record at all five stops. Look up a stable place ID under `places`, then a stop under `periods`.

- **Existence.** A finding records its source, or links to a published site reference or an internal c. 1550 assessment. A dated association points to the exact place and stop in the [source ledger](../data/research/source-coverage.json), where the locator, supported claim and uncertainty can be read together. An open entry has a next source and a question. Findings about replacement, demolition and later foundation apply to the particular entity or phase named in the row.
- **Extent.** The register distinguishes an unreviewed extent, a dated partial observation, a public reference point, a candidate shape and a shape specific to another phase. At Placeta de las Escuelas the parcel has a public marker, while the related wall entry records the 8.5 m observation. For c. 1550, match the variant ID to the research GeoJSON and use the place ID to retrieve its [geometry audit](../data/research/c1550/geometry-audit.json) and [M10.5 review decision](../data/research/c1550/m10.5-candidate.json). A place can have both a public marker and a candidate outline.

| First spatial job | Places in the register | First question |
| --- | --- | --- |
| 6c1 · c. 1100 | Inner Alcazaba Qadima wall, Monaita, Aynadamar, Placeta de las Escuelas | Can the excavation drawing place both ends of the measured wall? Record which other stretches have independent dating. |
| 6c2 · c. 1550 | Acequia Real, converted Great Mosque of the medina, Alhambra, Madraza | Which canal reaches and building edges do the dated sources support? Check the existing candidate for each. |
| 6c3 · c. 1800 | Darro, Bib-Rambla square, Bib-Rambla gate, Alcaicería | Which reaches, openings and block edges can be identified on Dalmau’s 1796 sheet? |
| 6c4 · c. 1850 | The same four places as 6c3 | Which edges appear on Contreras’s 1853 sheet after the 1843 fire? Check the Darro against the later 1858 vault works. |

Run `npm run continuity:check` to reconcile baseline coverage, source links, public markers, internal candidate variants and the batch IDs. When the scheduled search adds a dated place association, review its claim and update the corresponding register entry before rerunning this check. Job 6b can use the Madraza to test a shared place with both a public marker and an internal candidate, and Bib-Rambla to test separate entries for square and gate.

### Job 6b public period states

The [public period records](../data/periods/public-states.json) supply the map, layer counts, search and drawer. To add an approved shape in 6c, use its stable place ID and target period. A mapped record accepts explicit GeoJSON or `reuse_from` pointing to an approved shape of the same place in another period. Cite the source and locator and explain in both languages what establishes the location or unchanged extent. Set the dated name, use, category and location confidence. The validator rejects duplicate records, missing or circular geometry references, invalid geometry and unaudited sources. The c. 1550 research layers remain behind the internal build boundary.

| Place | Local walkthrough |
| --- | --- |
| Monaita | Search for Bab al-Unaydar at c. 1100. The approved location and the earlier reference marker resolve to one gate. |
| Bib-Rambla gate | Open `?period=c1800&feature=gate.bib-rambla` and switch to c. 1850. Both records identify the original street junction before dismantling. The gate and square have separate search results at c. 1850. |
| Bib-Rambla square | At c. 1492 the [Patronato’s monument entry](https://www.alhambra-patronato.es/edificios-lugares/puerta-de-bibarrambla) identifies the Nasrid square beside the gate. At c. 1550 the municipal record describes its enlargement. Both drawers explain the unmapped limits. Compare the [1796 outline](#job-6c3-first-c-1800-geometry) with the [1853 outline](#job-6c4-first-c-1850-geometry) and its cadastral reference. |
| Madraza Yusufiyya | The c. 1100 drawer records the absence of the institution and cites its foundation in 1349. The source opens in the whole catalog. |

At the end of 6b the local map had 2, 59, 2, 1 and 5 mapped places in slider order. The [outline browser check](../e2e/period-outline.spec.ts) switches between a shared polygon, a synthetic revised polygon and a source-only state. It reads the MapLibre geometry and camera after each switch and checks that a parcel marker does not duplicate the polygon.

Verification on 3 December 2026 passed both builds, the restricted-data check, the continuity register check, lint and 124 unit tests. Twelve focused Chromium desktop and emulated mobile WebKit checks passed for the polygon comparison, bilingual drawers, both Bib-Rambla source round trips and counts at all five stops. The catalog contains 152 works and 177 audited associations.

### Job 6c1 first c. 1100 geometry

The local c. 1100 map has two lines and two points. Switch either line to c. 1492 in its drawer to compare its extent across the two periods. The catalog contains 153 works and 178 audited associations.

| Place | c. 1100 decision | Evidence and limits |
| --- | --- | --- |
| Alcazaba Qadima wall | Approximate northern stretch from Monaita to the site of Las Pesas, about 350 m. | The municipal survey identifies the stretch and attributes towers along it to the last Zirid reign. The five vertices follow the first five points of the registered northern wall, anchored to the gate sites. The remainder of the c. 1492 circuit requires independent dating. [PGOM, ficha 53, p. 149](https://laccobius.granada.org/urbanismo.nsf/in/NUEVOPGOM/%24file/MEMORIA_ORDENACION_PGOM_08012024.pdf#page=150) |
| Monaita Gate | Point on the surviving gate at the western end of the line. | The standing gate fixes its location. Its early approach and adjoining walls need a phased plan. The parallel wall in trenches 2–3 of the 2000 excavation has a provisional date. [TABULA excavation record](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/17621) |
| Aynadamar | Approximate 647 m of the incoming channel, from the northern edge of Map 4 to its first depicted fork. | Martín Martín et al. explicitly reconstruct this reach for Zirid Granada. The longer chronology proposed by Trillo concerns the organization of water distribution. The upstream route to Alfacar and individual urban branches require separate spatial evidence. [Map 4, p. 135 and discussion, pp. 136–137](https://doi.org/10.17561/at.27.9097) · [Trillo, abstract](https://journals.uco.es/index.php/meridies/article/view/11794) |
| Placeta de las Escuelas, 1 | Point on parcel 7552005VG4175B. | The 2011 report measures 8.5 m of exposed wall, up to 4.02 m high (§3, p. 8). Page 9 locates the plot and p. 10 shows an elevation. The 2025 report shows the site and surviving fabric (figs. 1–5). Placing both ends requires a measured plan tied to the parcel. [2011 report](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/6426) · [2025 monitoring](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/36925) |

**Reproducing the two lines.** Both lines generalize cartography by Martín Martín et al. (2025). Map 4 is the authors’ Zirid reconstruction. Their Map 5 credits Orihuela Uzal and García Pulido (2008) and covers the eleventh to thirteenth centuries. The wall uses vertices 0 through 4 of the registered `qadima_north` chain on Map 5 with both ends fixed at the gate sites. The municipal survey supplies the period attribution. [Article and figures](https://doi.org/10.17561/at.27.9097) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Registration and controls](../data/reconstruction/water-urban-registration.json)

For the canal, render PDF pages 9 and 12 at 144 dpi (1191 × 1684 pixels, origin top left). The two map frames align horizontally. Grid rows 250, 319 and 674 on page 9 coincide with rows 222, 291 and 646 on page 12. Take the following centerline pixels from page 9, subtract 28 from each y, and multiply each row vector `[x, y − 28, 1]` by `affine_pixel_to_utm`. Convert the resulting EPSG:25830 coordinates to WGS84 longitude and latitude. [Affine matrix and residuals](../data/reconstruction/water-urban-audit.json)

```text
(657,266) (655,291) (652,321) (649,350) (645,380) (642,410) (637,439)
(630,462) (622,479) (615.5,490) (613,508) (610,522) (606.5,531)
```

The fit uses Monaita, Sagrario, Bab al-Difaf, Fajalauza and the Darro–Genil confluence. Its RMS error is 8.37 m. Independent check errors are 14.58 m at Elvira, 10.60 m at Las Pesas before fixing the wall endpoint, and 3.45 m at San Miguel Bajo. At zoom 14 in Granada, the RMS and largest independent error are about 2 and 4 CSS pixels respectively. The historical positional error remains unquantified, so the public drawers identify both lines as approximate.

Verification on 3 December 2026 passed the public and internal builds, continuity and data validation, lint, and 125 unit tests. Fourteen focused browser checks passed on desktop Chromium and emulated mobile WebKit, covering bilingual search and period switching, source navigation, map selection at both points and per-stop counts. [Line navigation checks](../e2e/public-period-states.spec.ts) · [Local c. 1100 preview](http://localhost:5173/granada-historica/?period=c1100)

### Job 6c2 first c. 1550 geometry

The [local c. 1550 map](http://localhost:5173/granada-historica/?period=c1550) shows five places: one precinct, one canal with two separate reaches, and three points. Four places in this batch already have a c. 1492 state that visitors can compare in the drawer. The fifth place is the existing glass workshop. The catalog contains 156 works and 182 audited associations.

| Reviewed place | Decision for c. 1550 | Evidence and remaining question |
| --- | --- | --- |
| Alhambra | Approximate polygon of the royal precinct, including the outer defense beside the Torre de los Picos. | The building accounts date construction of the Arrabal bastion to 1492–1495. The palace of Charles V was under construction inside the precinct in 1550. Other projecting defenses still need individually dated outlines. [Vílchez, pp. 151–152 and fig. 12](https://cuadernosdelaalhambra.alhambra-patronato.es/index.php/cdalhambra/article/download/153/151#page=12) · [Patronato, palace chronology](https://www.alhambra-patronato.es/la-historia-del-palacio) |
| Acequia Real | Two approximate axes, about 43 m through the Patio de la Acequia and 10 m across the outer ditch at the Torre del Agua. | Excavation identifies the central channel of the courtyard. Vílchez locates the ditch crossing and distinguishes it from the elevated channel inside the walls. The connecting bed, bed levels and masonry still need evidence for this date. [Courtyard archaeology](https://www.alhambra-patronato.es/patio-de-la-acequia-del-generalife-ocho-siglos-en-un-jardin) · [Vílchez, fig. 8 and the 1701 works](https://cehgr.es/index.php/cehgr/article/view/115) |
| Former Great Mosque | Same site point as c. 1492, now identified as the church serving the cathedral. | Espinar’s 1507 plan places the altars, courtyard and chapel and includes proposed works. Fernández-Puertas also uses a plan from 1705. Registering their corners to a common survey and dating the intervening construction would allow a footprint. [Espinar, pp. 255 and 260–261](https://doi.org/10.3989/alqantara.2019.008) · [Fernández-Puertas, pp. 56–57 and plate 11](https://revistaseug.ugr.es/index.php/meaharabe/article/view/14380) |
| Former Madraza | One council-house point. The city acquired the building in 1501 and incorporated the council chamber by 1513. | The oratory survives. An early measured plan showing both the former school and its adjoining chamber would establish the council premises before their Baroque enlargement. [UGR, construction phases](https://lamadraza.ugr.es/sede/palacio-de-la-madraza/sobre-el-palacio-de-la-madraza/) |

**Geometry provenance.** The four M10.5 candidates remain recorded as internal proposals in the [continuity register](../data/research/continuity-register.json). The [public records](../data/periods/public-states.json) carry their own geometry decisions. The Alhambra candidate followed the modern surviving wall in detail. For c. 1550, simplify the [audited c. 1492 exterior ring](../data/periods/c1492/areas.geojson) derived from OSM way 92528618. Apply Douglas–Peucker with a 14 m tolerance independently between zero-based vertices 0, 56, 62, 64 and 109. The three intermediate anchors preserve the bend around the Arrabal defenses identified in fig. 12. Use 88,800 m per longitude degree and 111,000 m per latitude degree in this local calculation. The maximum measured vertex deviation is 12.53 m, about 3.3 CSS pixels at zoom 14. This measures simplification of modern survey geometry. Historical edge error remains unquantified. [Survey objects and attribution](https://www.openstreetmap.org/way/92528618) · [OpenStreetMap reuse terms](https://www.openstreetmap.org/copyright)

For the canal, the two end points of the courtyard reach are the midpoints of the southern short edge of OSM way 268563936 and the northern short edge of way 674283323, rounded to seven decimal places. They bound the central part of the 49 m courtyard described by the Patronato. Way 1447884970 supplies the ends of the exterior ditch crossing. The tower immediately south and Vílchez’s fig. 8 distinguish it from way 1070349167 **inside** the fortification. The study also documents rebuilding at the crossing. These modern controls establish location at city scale. No historical sheet was traced or fitted, and no numerical error for the position of the 1550 channels is known. [Courtyard south](https://www.openstreetmap.org/way/268563936) · [Courtyard north](https://www.openstreetmap.org/way/674283323) · [Ditch crossing](https://www.openstreetmap.org/way/1447884970)

Verification on 3 December 2026 passed both builds, continuity and data validation, lint, and 126 unit tests. Twenty public browser checks passed across desktop Chromium and emulated mobile WebKit, including bilingual period switching, source round trips, the mosque pilot link and layer counts. Two additional internal-browser checks confirmed access to the Madraza research record. The local development preview also rendered the precinct and both canal reaches over the basemap.

### Job 6c3 first c. 1800 geometry

The local map has four selectable places at c. 1800. The dated engraving is Francisco Dalmau’s city survey engraved by Francisco Ribera, BNE MR/45/1. The BNE digitization is available in the Biblioteca Virtual de Andalucía. The municipal manuscript has its own catalog entry. The 1819 survey extends into the surrounding territory. [1796 engraving](https://www.bibliotecadigitaldeandalucia.es/catalogo/es/consulta/registro.do?id=1018955) · [Municipal manuscript](https://www.granada.org/inet/wcartografia.nsf/xtod/8EEAA834F1C6B43BC12573F0002F9A6F?open=)

| Place | c. 1800 geometry | What the sources establish |
| --- | --- | --- |
| Bib-Rambla square | Approximate polygon of the open square, about 0.63 ha. | The engraving names the square and depicts its building fronts. The trace closes the street mouths along the fronts. |
| Alcaicería | Approximate polygon of the plaza-facing sector, about 0.27 ha. | The street pattern matches the market identified on Ventura Sabatel’s reconstruction of the pre-fire area. The polygon stops at the transverse lane by the Sagrario. The full perimeter, individual shops and gates remain unresolved. [Pérez Ruiz et al., p. 2784, first figure](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/5127) |
| Darro | Two open reaches beside the Zacatín, about 127 m combined. | The centerlines follow visible water upstream of the Puente del Carbón. They break at the intervening crossing. Neither line represents a bank. |
| Bibarrambla Gate | Point at Arco de las Orejas and Salamanca, shared with c. 1492 and c. 1850. | The Patronato identifies the original site and the nineteenth-century dismantling. The 1796 engraving gives the surrounding street context. The width of the arch requires a measured plan. [Patronato’s account](https://www.alhambra-patronato.es/la-puerta-de-bibarrambla2) |

**Reproducing the alignment.** Use the main city sheet in [BVA image 10730226](https://www.bibliotecadigitaldeandalucia.es/catalogo/i18n/catalogo_imagenes/imagen_id.do?idImagen=10730226&formato=jpg&registrardownload=0), 3400 × 2289 pixels, with the origin at top left. The atlas publishes generalized observations on the 1796 work. The digital reproduction stays with the library. Using east and south in metres relative to (−3.599°, 37.176°), fit a four-parameter similarity by ordinary least squares to the first three controls. Use 88,800 m per degree of longitude and 111,000 m per degree of latitude. Modern building controls are footprint or roof-part centroids. [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

| Landmark and modern reference | Sheet pixel (x, y) | Longitude, latitude | Residual |
| --- | --- | --- | ---: |
| Cathedral apse, center of the radial plan · [OSM 1525113070](https://www.openstreetmap.org/way/1525113070) | 1976.8, 1331.6 | −3.59889924, 37.17667641 | 6.35 m |
| Cathedral bell tower · [OSM 438126631](https://www.openstreetmap.org/way/438126631) | 1990.4, 1410.4 | −3.59984905, 37.17643478 | 7.21 m |
| San Antón cloister courtyard · [OSM 850391937](https://www.openstreetmap.org/way/850391937) | 2323.6, 1550.4 | −3.60039034, 37.17260805 | 1.41 m |
| Independent check, Iglesia del Sagrario · [OSM 124069121](https://www.openstreetmap.org/way/124069121) | 2052.4, 1357.2 | −3.59903124, 37.17592690 | 8.08 m |
| Independent check, crossing at the Puente del Carbón · [audited bridge, middle vertex](../data/periods/c1492/lines.geojson) | 2133.6, 1335.2 | −3.598396, 37.1751453 | 1.54 m |

The fitted transform gives east = 866.211368 + 0.318867802x − 1.116969065y and south = −2714.057596 + 1.116969065x + 0.318867802y. Control RMSE is 5.61 m. At MapLibre zoom 14 in Granada, the larger independent discrepancy is about 2.1 CSS pixels. The bridge check uses the atlas’s probable crossing. These checks support interpretation at neighborhood scale and leave individual frontage positions approximate.

The following are the original sheet pixel observations for the [public WGS84 geometries](../data/periods/public-states.json). Close the two polygon rings back to their first vertex. For the river, retain the gap between the two runs.

| Trace | Sheet pixels in vertex order |
| --- | --- |
| Square | (2050.4,1424.4), (2061.6,1470.8), (2138.8,1452.8), (2138.8,1448.8), (2155.6,1444.0), (2146.8,1420.0), (2134.0,1396.4), (2115.2,1404.4), (2096.0,1413.6), (2078.0,1416.8) |
| Market sector | (2072.4,1372.8), (2080.4,1413.2), (2097.6,1411.2), (2126.0,1396.8), (2106.4,1353.6) |
| Upper river reach | (2078.4,1222.0), (2092.8,1242.0), (2102.4,1260.0), (2105.2,1269.6) |
| Lower river reach | (2107.6,1280.0), (2112.0,1296.8), (2119.6,1314.4), (2128.8,1330.0) |

Verification on 3 December 2026 passed continuity and data validation, both builds, lint, 127 unit tests and 18 focused browser checks in desktop Chromium and mobile WebKit. These covered bilingual place comparison, source round trips and layer counts. The catalog has 158 works and 185 audited associations. Eight works cover c. 1800. The local preview rendered the plaza, market sector, gate and river together over the modern basemap.

### Job 6c4 first c. 1850 geometry

The local c. 1850 map has five selectable places. Three former reference markers now have survey-based geometry. Their cadastral links still locate the underlying observations. The gate and Santa Cruz la Real remain points. The comparison uses José Contreras’s 1853 manuscript, AMGR 00.000.03, reproduced in figure 12 of the IGN study. Del Cid’s figure 1.101 helps identify buildings and crossings on the damaged manuscript, and p. 230 discusses the proposed planting in Bib-Rambla. [Municipal archive](https://www.granada.org/inet/wcartografia.nsf/xtod/55BE14150FCF4953C12573F00032839E?open=) · [IGN reproduction, PDF p. 21](https://www.ign.es/resources/acercaDe/libDigPub/Planimetria_Urbana_Granada.pdf#page=21) · [Del Cid, figs. 1.100–1.101](https://hdl.handle.net/10481/42149)

| Place | Reading of the 1853 plan | Limits and comparison |
| --- | --- | --- |
| Bib-Rambla | Approximate open square bounded by the surrounding fronts, including the side by the Casa de los Miradores. | The 1796 and 1853 outlines are independently registered. Differences below the alignment uncertainty cannot establish a street realignment. The planted rectangle on the later drawing was a proposal. |
| Alcaicería | The rebuilt sector facing the square, ending at the cross street. | The municipal account dates the fire and reconstruction. The polygon describes a group of blocks. The complete perimeter, shops and internal passages require more detailed evidence. [Municipal planning study](https://www.granada.org/urbanismo.nsf/c3abb01dbb6ecb39c125812100281f63/3dba4fc4a3c66eb2c125811400392846/$FILE/Memoria.pdf) |
| Darro | Three open reaches near the Zacatín, Puente del Carbón and Plaza del Carmen, about 170 m in total. | The breaks preserve crossings. The line extends farther downstream than the 1796 trace. This difference measures the area reviewed. Excavation at Reyes Católicos 23 documents the later vault, completed in 1858. [Excavation record](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/33590) |
| Bibarrambla Gate | Continue using the original street junction at Arco de las Orejas and Salamanca. | The sheet resolves the plaza approaches. The Patronato places the gate here before dismantling in 1873–1884. The arch width still needs a measured plan. [Patronato’s account](https://www.alhambra-patronato.es/la-puerta-de-bibarrambla2) |

**Reproducing the alignment.** Extract the embedded 1241 × 930 image in figure 12 of the IGN PDF (page 21, image Im28). Coordinates start at the upper left of that image. The atlas publishes generalized observations from the historical manuscript. The reproductions and interpretive drawing remain with their publishers. Apply the same local east/south axes as in 6c3, using the following three modern courtyard or roof centers to fit a similarity transform. Two other landmarks were withheld from the fit. [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

| Landmark | Pixel (x, y) | Longitude, latitude | Residual |
| --- | --- | --- | ---: |
| Cathedral apse · [roof center](https://www.openstreetmap.org/way/1525113070) | 585.4, 512.1 | −3.59889924, 37.17667641 | 1.58 m |
| Archbishop’s Palace · [courtyard](https://www.openstreetmap.org/way/1069967607) | 604.9, 546.0 | −3.59968546, 37.17579238 | 2.18 m |
| Former Carmen convent, now the town hall · [courtyard](https://www.openstreetmap.org/way/207379266) | 663.9, 536.6 | −3.59847952, 37.17435681 | 1.04 m |
| Independent check, Sagrario · [church](https://www.openstreetmap.org/way/124069121) | 609.7, 528.1 | −3.59903124, 37.17592690 | 6.70 m |
| Independent check, San Antón · [cloister](https://www.openstreetmap.org/way/850391937) | 695.7, 607.9 | −3.60039034, 37.17260805 | 10.75 m |

With (−3.599°, 37.176°) as origin, east = 686.505672 + 1.350551323x − 2.865374061y and south = −2445.447460 + 2.865374061x + 1.350551323y, in metres. Convert back using 88,800 m per longitude degree and 111,000 m per latitude degree. The fit has 1.67 m RMS residual, one reproduction pixel represents about 3.17 m, and the larger independent discrepancy is 10.75 m (2.8 CSS pixels at MapLibre zoom 14 in Granada). Use the traces at neighborhood scale.

| Trace | Reproduction pixels in vertex order |
| --- | --- |
| Square, close ring | (610.6,565.1), (626.1,562.9), (633.4,561.0), (637.9,560.0), (638.7,549.6), (636.3,543.9), (625.3,547.0), (610.6,550.7) |
| Market sector, close ring | (635.4,543.4), (630.4,525.6), (621.1,529.3), (626.9,545.9) |
| Darro, upper | (633.1,498.0), (634.7,504.1), (636.6,510.6), (639.4,518.4) |
| Darro, middle | (641.1,523.1), (643.7,528.0), (645.9,532.0) |
| Darro, lower | (647.9,535.3), (653.0,542.3), (659.0,550.4), (661.1,553.0) |

Verification on 3 December 2026 passed continuity and data validation, catalog identity checks, both builds, lint and 128 unit tests. Eighteen public and two internal browser checks passed on desktop Chromium and mobile WebKit. Clicking each of the four reviewed places in the local preview opened its dated record. The catalog contains 159 works and 187 audited associations, including 11 works for c. 1850. Mapped place totals in slider order are 4, 59, 5, 4 and 5.

### Job 6d comparison and expansion

The public map gained 38 place-period geometries. Each count below is a unique selectable place at that stop. A canal drawn in two disconnected reaches counts as one line. The 59 places at c. 1492 include the 58-feature reconstruction and the separate Horno del Vidrio excavation marker.

| Stop | Before 6d | Points | Lines | Areas | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| c. 1100 | 4 | 4 | 6 | 3 | 13 |
| c. 1492 | 59 | 17 | 24 | 18 | 59 |
| c. 1550 | 5 | 12 | 1 | 2 | 15 |
| c. 1800 | 4 | 6 | 2 | 4 | 12 |
| c. 1850 | 5 | 10 | 2 | 4 | 16 |

**What changed on the map**

- **Zirid Granada.** Map 4 separates the citadel, Axares and the right-bank sector of the medina. Each has its own area. The river and irrigation traces follow the same reconstruction. The Tableros point marks the surviving southern abutment. The medieval name of the crossing and the bounds of the early bath remain open. [Martín Martín et al., map 4, p. 135, CC BY 4.0](https://doi.org/10.17561/at.27.9097) · [Tableros monument record](https://turismo.granada.org/es/monumento/fortaleza/puerta-tableros-puente-del-cadi)
- **Morisco Granada.** The Corral del Carbón changes from a Nasrid funduq to the playhouse recorded after its sale in 1531. The area approximates the surviving central courtyard. At the imperial palace a point locates the courtyard foundations during construction. The new cathedral site, Royal Chapel, Baño del Nogal, Campo del Príncipe and two parish churches can be selected individually. [Patronato, Corral del Carbón](https://www.alhambra-patronato.es/descubrir/monumentos-andalusies/corral-del-carbon) · [Courtyard location, © OpenStreetMap contributors](https://www.openstreetmap.org/way/207379357)
- **The two surveyed cities.** Dalmau and Contreras each supply an outline for the Alhambra precinct, a smaller footprint for the palace of Charles V, a line along the Genil and a crossing point for the Puente del Carbón. The cathedral apse is independently identifiable on both plans. On the 1853 plan, Del Cid’s numbered key also locates the Hospital Real, Puerta de Elvira, San Cristóbal, Lonja, Capilla Real and San Matías. The drawings generalize individual towers, wall breaks and roof bays. [Dalmau, 1796](https://www.bibliotecadigitaldeandalucia.es/catalogo/es/consulta/registro.do?id=1018955) · [Contreras, 1853, IGN fig. 12](https://www.ign.es/resources/acercaDe/libDigPub/Planimetria_Urbana_Granada.pdf#page=21) · [Del Cid, fig. 1.101](https://hdl.handle.net/10481/42149)
- **Defensive continuity.** Elvira can be followed at all five stops. At c. 1100 the marker gives the approximate approach. At c. 1550 it identifies the fortified entrance before the barbicans came down. At c. 1800 it identifies the outer arch after the forecourt was levelled. The municipal survey dates the barbican demolition to 1612. [PGOM, entry 22, p. 127](https://www.granada.org/urbanismo.nsf/in/NUEVOPGOM/%24file/MEMORIA_ORDENACION_PGOM_08012024.pdf#page=128)

**Reproducing the outlines.** The trace file records the source sheet, pixel frame, registration and vertices for each polygon and river or canal traced in this batch. The two later Alhambra traces use their respective city survey’s rotation and scale, translated to the centre of the imperial palace courtyard. The Genil uses the city alignment without that translation. The independent centre-city errors reported in 6c3 and 6c4 do not measure error at the Alhambra or the Genil. Use those outlines at city scale. [Trace observations](../data/reconstruction/job-6d-traces.json) · [Palace courtyard control, © OpenStreetMap contributors](https://www.openstreetmap.org/way/86505608)

**What remains to map.** All 272 register entries across 82 places have a disposition. In 151 comparisons the audited catalog has no dated attestation for that place and stop. Another 20 have historical evidence but insufficient spatial evidence for a shape. Twenty-seven c. 1550 candidate geometries remain in specialist review. The register also records 18 phase exclusions, 53 approved geometries and three parcel reference points. These counts describe the continuity review. The original c. 1492 reconstruction is inventoried separately.

| Stop | No dated attestation | Extent unresolved | Candidate in review | Examples of outstanding decisions |
| --- | ---: | ---: | ---: | --- |
| c. 1100 | 30 | 5 | 0 | Date the Bañuelo foundation and bound Garnata al-Yahud. Locate the early Elvira road and the Axares and lower-medina wall sections. |
| c. 1492 | 0 | 1 | 0 | Establish the edges of Bib-Rambla before the documented enlargement. |
| c. 1550 | 26 | 12 | 27 | Register the frontages of Bib-Rambla, the limits of the potters’ quarter and the Generalife terraces. Each private variant retains its audit and decision. |
| c. 1800 | 48 | 1 | 0 | Establish which part of the Molinos gate was standing at this stop. |
| c. 1850 | 47 | 1 | 0 | Locate the remaining Maristán fabric during the demolition sequence. |

Each deferred entry names a next source and the spatial question it must answer. The source ledger now has 159 works and 199 audited associations. [Continuity register](../data/research/continuity-register.json) · [Source ledger](../data/research/source-coverage.json)

**Visual comparison.** The city screenshots use centre (−3.5926, 37.1774), zoom 14.15. The neighborhood screenshots use (−3.5989, 37.1756), zoom 16. Both use a 1440 × 900 viewport. The series show the three Zirid areas and, at the same neighbourhood scale, the transition from the playhouse courtyard to the later surveyed market blocks. The basemap credits appear on each frame. Run `node scripts/compare-period-maps.mjs` to capture all ten original frames and the selectable place IDs, geometry types and labels reported by MapLibre. [City comparison](qa/6d/city.jpg) · [Neighborhood comparison](qa/6d/neighborhood.jpg)

**Visitor checks.** Desktop Chromium and mobile WebKit exercised the slider, search and drawer in Spanish and English. The Bibarrambla gate retains its location between c. 1550 and c. 1800. The palace of Charles V changes from a construction-site point to Dalmau’s surveyed footprint and restores its earlier title on the return trip. Public layer counts were reconciled against the data at every stop. [Browser checks](../e2e/public-period-states.spec.ts)

Local verification on 3 December 2026 passed both builds, the catalog and continuity checks, lint and all 129 unit tests. The final public build passed its layer reconciliation in both browsers. Seven internal browser checks passed and the suite skipped its three desktop-only cases on mobile WebKit.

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
| 3 December 2026 | 6a · Complete | [Continuity register and spatial batches](#job-6a-continuity-register). Verified 232 baseline comparisons, 263 total entries and all 39 internal candidate variants. Next is 6b, loading approved shapes by stop. |
| 3 December 2026 | 6b · Complete locally | [Public period states and verification](#job-6b-public-period-states). Next is 6c1, the c. 1100 wall, Monaita, Aynadamar and Placeta batch. |
| 3 December 2026 | 6c1 · Complete locally | [Four c. 1100 geometry decisions and tracing evidence](#job-6c1-first-c-1100-geometry). Next is 6c2, the first c. 1550 spatial batch. |
| 3 December 2026 | 6c2 · Complete locally | [Four c. 1550 decisions and geometry provenance](#job-6c2-first-c-1550-geometry). Next is 6c3, the c. 1800 spatial batch. |
| 3 December 2026 | 6c3 · Complete locally | [Four c. 1800 decisions and local survey alignment](#job-6c3-first-c-1800-geometry). Next is 6c4, the c. 1850 comparison. |
| 3 December 2026 | 6c4 · Complete locally | [Four c. 1850 decisions and local survey alignment](#job-6c4-first-c-1850-geometry). Next is 6d, comparison and expansion across the five stops. |
| 3 December 2026 | 6d · Complete locally | [All five stops compared, 38 new geometries, reviewed register and remaining shape decisions](#job-6d-comparison-and-expansion). |
