# Job 8i · Granada at c. 1492 and c. 1850

**Checkpoint before the district revision.** The paired captures below document the 8i baseline. The [updated city view](1850-districts.jpg) shows the expanded parents, San Miguel Bajo, El Salvador and Puerta Monaita. Prioritize 8i3 for further district coverage.

At that checkpoint the public map loaded 60 distinct places in 1492 and 29 in 1850. Four of the eight 1492 barrio identities have separate 1850 polygons. Both major rivers now span the city, but all nine baseline irrigation channels lack an 1850 line. The upper Albaicín and the inhabited land between Ciudad baja, the Genil and the Realejo are the most consequential district gaps in these views.

## Matched captures

Each pair shows 1492 on the left and 1850 on the right. The captures use the Spanish public map, the same 1280 × 840 desktop viewport, north up, zero pitch, and no selected feature. The period panel and header were hidden for the capture so both sides expose the same streets. Basemap, historical styling, attribution and scale are visible. Coordinates are longitude, latitude. The default and city cameras answer different questions: what a visitor first sees and what is legible one zoom step closer.

| Pair | Center | Zoom | Observation |
|---|---|---:|---|
| [Opening view](default.jpg) | −3.5986, 37.1773 | 13.25 | Both rivers are visible in 1850. The lighter district fills and the absence of the canal lines make the city read more sparsely. |
| [City](city.jpg) | −3.5926, 37.1774 | 14.15 | The Alhambra precinct is recognizable in both years. Generalife has its estate label in 1492. Its 1850 footprint is present but its sector label is missing. |
| [Upper Albaicín and Darro](north.jpg) | −3.5919, 37.1808 | 15.6 | San Pedro occupies the river-facing part of the 1850 hillside. Most of the slope above it has only the parent Albaicín polygon. |
| [Lower town and market](center.jpg) | −3.5989, 37.1756 | 16 | Ciudad baja and La Magdalena meet west of the market. The open and covered Darro reaches pass the rebuilt market. The opposite bank has little district coverage. |
| [Southern districts](south.jpg) | −3.5968, 37.1717 | 15.1 | Realejo, Antequeruela and the San Antón fields occupy separate areas. A large unfilled area remains around San Matías and towards the Genil. San Antón’s fields describe cultivation. They cannot stand in for the built suburb. |
| [Darro mouth and Genil](rivers.jpg) | −3.5966, 37.1684 | 16 | The Darro meets the Genil in both views. The 1850 centreline visibly departs from the modern basemap near the river bend. The 1853 bridge controls support its position at the crossings. |

## District and precinct inventory

Rows correspond to distinct place IDs in the [baseline areas](../../../data/periods/c1492/areas.geojson) and [public period states](../../../data/periods/public-states.json). An open question here means the atlas lacks an approved 1850 outline. It makes no claim that the land was empty.

| Baseline place or model | What the 1850 visitor sees | Disposition |
|---|---|---|
| Albaicín, parent district | Albaicín | Approximate occupied hillside, including cultivated pockets. Uphill edges remain uncertain. |
| Alcazaba Qadima | Parent fill only | Identify the nineteenth-century neighborhood or parish cores around the former citadel. |
| Arrabal del Albaicín / al-Bayyazin | Parent fill only | Look for a distinct upper settlement around the Salvador and San Luis. Its extent needs independent controls. |
| Axares | San Pedro | Approximate lower barrio. Its boundary follows the mapped river for 345 m. |
| Medina baja | Ciudad baja | Approximate university, cathedral and market sector. Its southern extent leaves the opposite bank open. |
| Arrabal del Arenal / la Rambla | La Magdalena | Mesones and Calle Gracia establish the core. It shares 355 m of edge with Ciudad baja. |
| Garnata al-Yahud | No distinct successor mapped | Resolve the built sector around San Matías against block and street evidence. The medieval identification alone cannot define an 1850 neighborhood. |
| Arrabal de los Alfareros | Realejo | Approximate occupied core near Santo Domingo and Campo del Príncipe. |
| Antequeruela | Antequeruela | Separate hillside core. It shares 170 m of edge with Realejo. |
| Arrabal de la Loma | No distinct successor mapped | Check how far development extended toward Vistillas and Los Ángeles, and where the built edge gave way to hillside. |
| Extensión urbana tardonazarí | No city-wide occupation envelope | This is explicitly a late Nasrid model. A separate 1853 built-up envelope would need its own interpretation of buildings, gardens and open land. |
| Alhambra | Alhambra | Resolved coordinates match 1492. Palacio de Carlos V has its own footprint within the precinct. |
| Generalife | Generalife | Resolved coordinates match 1492. Its 1850 subtype is still `palace_courtyard`. The [sector-label layer](../../../src/map/MapView.tsx) accepts `palatine_estate`, which is the 1492 subtype. Correct the estate-level presentation in 8i1. |

**Later-period geography.** Huertas de San Antón is the one additional agricultural sector drawn for 1850. Searching Fígares finds it. The later housing estate belongs to the twentieth century. Santa Cruz la Real and San Matías are mapped as points. The built neighborhoods of San Matías, Las Angustias and the southern San Antón approach need area review. North of the core, Hospital Real marks a building while the San Ildefonso approach remains open for settlement review. La Magdalena, Realejo and San Pedro are already counted as period-specific barrio identities above. Mauror is a gazetteer candidate with no independent 1492 polygon.

## Watercourses and edges

| Baseline watercourse | 1850 geometry and unresolved reach |
|---|---|
| Río Darro | 5,652 m versus 5,664 m in 1492. All eight joins between its nine parts coincide. Four covered parts distinguish the urban crossings. The last vertex touches the Genil. The valley bends, portal thresholds and exact historical mouth remain approximate. |
| Río Genil | 9,715 m versus 9,738 m in 1492, with the same endpoints. The largest separation between the two published lines is about 32 m. At the outer margins of the 1853 sheet, the registered survey and modern reference differ by roughly 215–280 m. The outer bends still need independent controls. |
| Aynadamar | No line. Check the Fajalauza approach and supply to the upper Albaicín. |
| Axares | No line. Locate the San Pedro hillside distribution reach. |
| Romayla | No line. Test the supply route at the Zacatín and the rebuilt market. |
| Cadí | No line. Check the reach serving San Cecilio and the upper Realejo. |
| Ramal del Realejo | No line. Establish its branch point and downstream district before extending a route. |
| Acequia Gorda | No line. Test the Genil diversion and one identifiable conveyance reach. |
| Tarramonta | No line. Check the intake and first Vega reach separately from the river. |
| Arabuleila | No line. Check the intake and distinguish its course from Tarramonta. |
| Acequia Real de la Alhambra | No line. Check the estate supply using the 1847 Generalife survey and period water records. |

Lengths and seams were checked against the resolved geometries using the Phase 8 local metric frame (88,800 m per longitude degree and 111,000 m per latitude degree). San Pedro is nested within the Albaicín. The Magdalena–Ciudad baja and Realejo–Antequeruela polygons meet without overlapping area. The 1850 Darro follows roughly 801 m of the Albaicín boundary and does not cut across the interior of any mapped district. These checks test how the drawings fit together. Garden edges, parish limits and riverbanks remain historical uncertainties. [Registration and source locators](../../PHASE-8-CITY-COVERAGE.md#job-8c--registering-the-genil-locally) · [Continuity findings](../../../data/research/continuity-register.json)

## Follow-ups before c. 1800

Each job handles at most two shapes. For a polygon or line, record a dated locator, the name or use it supports, a confidence grade and the unresolved edge or reach. Recheck the relevant camera pair. If the evidence supports only a short reach or a parish core, publish that extent and document the remaining gap.

| Job | Bounded deliverable |
|---|---|
| **8i1 · Generalife** | Correct the 1850 estate presentation and confirm its label at the city camera. Preserve the existing estate footprint and approximate grade. |
| **8i2 · Upper Albaicín · cores mapped** | Test up to two barrio cores at the former Qadima and upper al-Bayyazin locations against Contreras’s keyed churches and dated street lists. Resolve their relationship to the parent polygon. |
| **8i3 · Southern town** | Locate San Matías and Las Angustias. Draw up to two supported inhabited cores and reconcile their edges with Ciudad baja and Realejo. |
| **8i4 · Southern fringe** | Resolve La Loma’s later settlement toward Vistillas/Los Ángeles and the built San Antón approach beside the huertas. Document the successor identity or the remaining evidence gap for each. |
| **8i5 · Northern approach** | Use Hospital Real and the period road network to locate San Ildefonso’s built core. Publish one supported outline or record the unresolved edges. |
| **8i6 · Palace and upper hillside water** | Resolve the Acequia Real estate reach and one reach of Aynadamar using dated plans and distribution records. |
| **8i7 · Darro-side supply** | Resolve one reach each of Axares and Romayla near San Pedro and the Zacatín. Distinguish channels from the river. |
| **8i8 · Southern distribution** | Resolve the Cadí and Ramal del Realejo independently. Check their endpoints against the southern districts. |
| **8i9 · Genil irrigation** | Resolve an Acequia Gorda reach and the Tarramonta intake or first downstream reach. |
| **8i10 · Vega and river controls** | Resolve the Arabuleila intake or first reach. Test the outer Genil bends against independent surveyed landmarks before revising the one existing river shape. |
| **8i11 · Darro verification and recapture** | Test the valley or urban portal alignment against an independent control. Revise the existing Darro only where supported, repeat the fixed views, and record which 1850 gaps remain before 8j1. |
