import { expect, test } from '@playwright/test'
import { useLocalBasemap } from './local-basemap'
import sources from '../data/sources.json' with { type: 'json' }
import { openPeriodSelector } from './open-period-selector'

for (const locale of ['es', 'en'] as const) {
  test(`locates the persistent Bibarrambla gate and the changing imperial palace using the slider in ${locale}`, async ({ page }) => {
    const es = locale === 'es'
    const searchLabel = es ? 'Buscar en la Granada histórica' : 'Search historical Granada'
    await useLocalBasemap(page)
    for (const [id, query, early, late] of [
      ['gate.bib-rambla', 'Arco de las Orejas', es ? 'Puerta de Bibarrambla' : 'Bibarrambla Gate', es ? 'Puerta de Bibarrambla' : 'Bibarrambla Gate'],
      ['royal.palace-charles-v', 'Carlos V', es ? 'Palacio de Carlos V' : 'Palace of Charles V', es ? 'Palacio de Carlos V' : 'Palace of Charles V'],
    ]) {
      await page.goto(`?period=c1492&lang=${locale}`)
      await openPeriodSelector(page)
      const slider = page.getByRole('slider')
      await slider.press('ArrowRight')
      await expect(slider).toHaveValue('2')
      const search = page.getByRole('combobox', { name: searchLabel })
      if (!await search.isVisible()) await page.getByRole('button', { name: searchLabel }).click()
      await search.fill(query)
      await page.getByRole('option').filter({ hasText: early }).click()
      const drawer = page.locator('.feature-drawer')
      await expect(drawer.getByRole('heading', { name: early, exact: true })).toBeVisible()
      await expect(page).toHaveURL(new RegExp('feature=' + id.replaceAll('.', '\\.')))
      await drawer.getByRole('combobox').selectOption('c1800')
      await expect(drawer.getByRole('heading', { name: late, exact: true })).toBeVisible()
      await expect(drawer.locator('.drawer-lede').first()).toContainText(id === 'royal.palace-charles-v' ? '1796' : '1873')
      await drawer.getByRole('combobox').selectOption('c1550')
      await expect(drawer.getByRole('heading', { name: early, exact: true })).toBeVisible()
    }
  })

  test(`compares the c. 1550 precinct and canal with their 1492 shapes in ${locale}`, async ({ page }) => {
    const es = locale === 'es'
    await useLocalBasemap(page)
    for (const [id, datedName, evidence, reference] of [
      ['royal.alhambra', es ? 'Alhambra' : 'Alhambra', '1492–1495', 'source.alhambra-arrabal-study-2022'],
      ['water.acequia-real-alhambra', es ? 'Acequia Real' : 'Royal Canal', '1701', 'source.vilchez-acueducto-2022'],
    ]) {
      await page.goto(`?period=c1550&feature=${id}&lang=${locale}`)
      const drawer = page.locator('.feature-drawer')
      const heading = drawer.getByRole('heading', { name: datedName, exact: true })
      await expect(heading).toBeVisible()
      await expect(drawer.locator('.drawer-lede').first()).toContainText(evidence)
      const title = sources.find(entry => entry.id === reference)!.title
      await drawer.getByRole('button', { name: title, exact: true }).click()
      await expect(page.locator(`[data-source-id="${reference}"] summary`)).toBeFocused()
      await page.keyboard.press('Escape')
      const chooser = drawer.getByRole('combobox')
      await chooser.selectOption('c1492')
      await expect(drawer).not.toContainText(evidence)
      await chooser.selectOption('c1550')
      await expect(heading).toBeVisible()
    }
  })

  test(`finds both Zirid lines and follows their dated evidence in ${locale}`, async ({ page }) => {
    const es = locale === 'es'
    await useLocalBasemap(page)
    for (const [query, id, source, evidence] of [
      ['Las Pesas', 'walls.alcazaba-qadima-inner', 'source.granada-pgom-muralla-ziri', 'Abd Allah'],
      ['Aynadamar', 'water.acequia-aynadamar', 'source.ujaen-water-route-2025', es ? 'primera bifurcación' : 'first depicted fork'],
    ]) {
      await page.goto(`?period=c1100&lang=${locale}`)
      const label = es ? 'Buscar en la Granada histórica' : 'Search historical Granada'
      const search = page.getByRole('combobox', { name: label })
      if (!await search.isVisible()) await page.getByRole('button', { name: label }).click()
      await search.fill(query)
      await page.getByRole('option', { name: new RegExp(query) }).click()
      const drawer = page.locator('.feature-drawer')
      await expect(drawer).toContainText(evidence)
      await expect(page).toHaveURL(new RegExp(`feature=${id.replaceAll('.', '\\.')}`))
      const title = sources.find(entry => entry.id === source)!.title
      await drawer.getByRole('button', { name: title, exact: true }).click()
      await expect(page.locator(`[data-source-id="${source}"] summary`)).toBeFocused()
      await page.keyboard.press('Escape')
      const chooser = drawer.getByRole('combobox')
      await chooser.selectOption('c1492')
      await expect(drawer).not.toContainText(evidence)
      await chooser.selectOption('c1100')
      await expect(drawer).toContainText(evidence)
    }
  })

  for (const [period, id, query, esName, enName, reference, locator, esConfidence, enConfidence] of [
    ['c1550', 'civic.lonja-mercaderes', 'Arcos de la Lonja', 'Lonja de Mercaderes', 'Merchants’ Exchange', 'source.granada-lonja-mercaderes', '1518', 'frente probable', 'probable frontage'],
    ['c1550', 'civic.real-chancilleria', 'Patio de la Audiencia', 'Real Chancillería', 'Royal Chancery', 'source.granada-chancilleria', '1540', 'contorno probable', 'probable outline'],
    ['c1550', 'civic.university-curia', 'Patio del Colegio Imperial', 'Universidad y Colegio de Santa Cruz', 'University and College of Santa Cruz', 'source.ugr-old-university-building-1975', '118–120', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.san-miguel-bajo', 'Cabecera de San Miguel', 'San Miguel Bajo', 'San Miguel Bajo', 'source.ugr-urban-transformation', '8–9', 'área aproximada', 'approximate area'],
    ['c1550', 'religious.san-jeronimo', 'Patio mayor jerónimo', 'San Jerónimo', 'San Jerónimo', 'source.aguila-fuentes-2003', '113', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.santa-cruz-real', 'Nave de los dominicos', 'Santa Cruz la Real', 'Santa Cruz la Real', 'source.junta-santo-domingo-1992', '1532', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.san-jose', 'Torre de los Morabitos', 'San José', 'San José', 'source.agencia-san-jose', '1525', 'base cuadrada', 'square base'],
    ['c1550', 'religious.san-juan-reyes', 'Naves de los Conversos', 'San Juan de los Reyes', 'San Juan de los Reyes', 'source.granada-san-juan-reyes', '1520', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.san-luis', 'San Luis de los Franceses', 'San Luis', 'San Luis', 'source.rodriguez-san-luis-2025', '119', 'contorno probable', 'probable outline'],
    ['c1550', 'civic.maristan', 'Patio de la ceca', 'Casa de la Moneda', 'Royal Mint', 'source.salmeron-maristan-2023', '17', 'contorno probable', 'probable outline'],
    ['c1550', 'civic.hospital-real', 'Claustro de 1536', 'Hospital Real', 'Royal Hospital', 'source.ugr-patio-capilla-2023', '1536', 'contorno probable', 'probable outline'],
    ['c1550', 'gate.alhambra-arms', 'Recodo de las Armas', 'Puerta de las Armas', 'Arms Gate', 'source.vilchez-foso-alhambra-2011', '1532', 'recorrido probable', 'probable bent passage'],
    ['c1550', 'gate.alhambra-seven-floors', 'Acceso de Bab al-Gudur', 'Puerta de Siete Suelos', 'Seven Floors Gate', 'source.patronato-siete-suelos', '1812', 'aproxima la llegada', 'approximates the approach'],
    ['c1550', 'walls.alhambra-perimeter', 'Lienzos de Cabezas y Bruja', 'Muralla de la Alhambra', 'Alhambra walls', 'source.vilchez-foso-alhambra-2011', '1532', 'alineación probable', 'probable curtain alignments'],
    ['c1550', 'gate.alhambra-justice', 'Torre de la Explanada', 'Puerta de la Justicia', 'Justice Gate', 'source.patronato-justice-gate', '1348', 'contorno probable', 'probable outline'],
    ['c1550', 'gate.puerta-granadas', 'Cimentación de Gomérez', 'Puerta de las Granadas', 'Gate of the Pomegranates', 'source.alhambra-puerta-granadas-study', '1545–1548', 'El punto sitúa la obra', 'The point marks the works'],
    ['c1550', 'water.pilar-carlos-v', 'Abrevadero imperial', 'Pilar de Carlos V', 'Charles V Fountain', 'source.aguila-fuentes-2003', '64', 'huella probable', 'probable basin footprint'],
    ['c1550', 'water.acequia-cadi', 'Cadí de Vargas', 'Acequia del Cadí', 'Cadí Canal', 'source.orihuela-garcia-water-2008', '144–145', 'aproxima la llegada', 'approximates the approach'],
    ['c1550', 'water.acequia-gorda', 'Toma de Cenes', 'Acequia Gorda', 'Gorda Canal', 'source.cenes-pgou-presa-real', '300 m', 'eje probable', 'probable outlet'],
    ['c1550', 'water.acequia-aynadamar', 'Ramal de los Abades', 'Acequia de Aynadamar', 'Aynadamar Canal', 'source.agencia-aljibes-2022', '20', 'aproxima el', 'approximates the'],
    ['c1550', 'water.acequia-romayla', 'Ramal del Zacatín', 'Acequia de Romayla', 'Romayla Canal', 'source.ugr-water-ordinances-2022', '29–30', 'aproxima el', 'approximates the'],
    ['c1550', 'route.elvira-axis', 'Ensanche de Elvira', 'Calle Elvira', 'Elvira Street', 'source.junta-western-wall-2006', '1548', 'eje probable', 'probable street axis'],
    ['c1550', 'gate.monaita', 'Umbral de Monaita', 'Puerta Monaita', 'Monaita Gate', 'source.irmeis-monaita-2001', '189–190', 'umbral probable', 'probable threshold'],
    ['c1550', 'gate.fajalauza', 'Acceso de los alfareros', 'Puerta de Fajalauza', 'Fajalauza Gate', 'source.agencia-fajalauza', '1517', 'aproxima la llegada', 'approximates the approach'],
    ['c1550', 'water.darro', 'Ribera de los mercaderes', 'Río Darro', 'River Darro', 'source.galera-zacatin-1999', '68–72', 'aproxima el cauce', 'approximates the channel'],
    ['c1550', 'water.genil', 'Genil del Humilladero', 'Río Genil', 'River Genil', 'source.junta-puente-genil-2006', 'Puente del Genil', 'aproxima el tramo', 'approximates the reach'],
    ['c1550', 'bridge.carbon', 'Paso de la Alhóndiga Nueva', 'Puente del Carbón', 'Carbón Bridge', 'source.galera-zacatin-1999', '69–70', 'eje probable', 'probable crossing axis'],
    ['c1550', 'gate.alhambra-arrabal', 'Umbral del Arrabal', 'Puerta del Arrabal', 'Arrabal Gate', 'source.alhambra-arrabal-study-2022', 'fig. 12', 'posición probable', 'probable position'],
    ['c1550', 'royal.generalife', 'Jardín de la Acequia', 'Generalife', 'Generalife', 'source.patronato-patio-acequia', '49 × 13', 'emblemas de los Reyes Católicos', 'Catholic Monarchs’ emblems'],
    ['c1550', 'royal.casa-castril', 'Portada de Castril', 'Casa de Castril', 'Casa de Castril', 'source.museo-castril-folleto', '1539', 'frente conservado', 'surviving frontage'],
    ['c1550', 'royal.casa-tiros', 'Torre de Pavaneras', 'Casa de los Tiros', 'Casa de los Tiros', 'source.museo-tiros-folleto', 'P. 1', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.albaicin-great-mosque', 'Sahn del Salvador', 'Antigua aljama del Albaicín', 'Former Albaicín mosque', 'source.lindez-albaicin-plan', '4–5', 'contorno probable', 'probable outline'],
    ['c1550', 'religious.salvador-collegiate', 'Oratorio del Salvador', 'Colegiata del Salvador', 'Salvador collegiate church', 'source.agencia-salvador', '1565', 'área aproximada', 'approximate area'],
    ['c1550', 'quarter.zenete', 'Arrabal del Zenete', 'El Zenete', 'El Zenete', 'source.seco-cenete-1966', '43–49', 'bajo los muros', 'below the Alcazaba walls'],
    ['c1550', 'quarter.rauda', 'Santa Isabel de los Abades', 'La Rauda', 'La Rauda', 'source.nunez-mezquitas-albaicin', '1527', 'arrabal oriental', 'eastern suburb'],
    ['c1550', 'quarter.fajalauza', 'Barrio de Fajalauza', 'Fajalauza', 'Fajalauza', 'source.agencia-fajalauza', '1517', 'camino exterior', 'outside the gate'],
    ['c1550', 'urban.albaicin', 'Ladera parroquial', 'Albaicín', 'Albaicín', 'source.ugr-urban-transformation', '8–12', 'área aproximada', 'approximate area'],
    ['c1550', 'quarter.ramla', 'Barrio de La Magdalena', 'La Magdalena', 'La Magdalena', 'source.luna-magdalena-1980', '188–198', 'núcleo de Mesones', 'Mesones core'],
    ['c1550', 'quarter.antequeruela', 'Barrio de Antequeruela', 'Antequeruela', 'Antequeruela', 'source.junta-realejo-sondeos-2006', '1666', 'núcleo de la ladera', 'hillside core'],
    ['c1550', 'urban.lower-medina', 'Núcleos del Darro', 'Ciudad baja', 'Lower town', 'source.ugr-urban-transformation', 'fig. 17', 'línea aproxima', 'line estimates'],
    ['c1550', 'quarter.alfajjarin', 'Alfajjarín', 'Realejo', 'Realejo', 'source.garrido-alfareros-2024', '676–677', 'núcleo más amplio', 'broader district'],
    ['c1550', 'quarter.loma', 'Mendoza', 'Campo de la Loma', 'Campo de la Loma', 'source.ugr-palacio-mendoza', '1540', 'alineación probable', 'probable alignment'],
    ['c1550', 'quarter.axares', 'Gloria 5', 'Axares', 'Axares', 'source.lara-axares-2017', '39–42', 'El área aproxima', 'area approximates'],
    ['c1850', 'route.darro-axis', 'Carrera del Darro de Contreras', 'Carrera del Darro', 'Carrera del Darro', 'source.amgr-cartografia-9-1853', '1853', 'aproxima la calle', 'approximates the street'],
    ['c1850', 'route.zacatin-axis', 'Zacatín de la Alcaicería reconstruida', 'Zacatín', 'Zacatín', 'source.amgr-cartografia-9-1853', '1853', 'eje probable', 'probable centreline'],
    ['c1550', 'commerce.alcaiceria', 'Tiendas de la Aduana de la seda', 'Alcaicería', 'Alcaicería', 'source.porras-protocolos-1544-1551', '253', 'sector probable', 'probable shop sector'],
    ['c1550', 'route.zacatin-axis', 'Platero de la puerta de la Alcaicería', 'Zacatín', 'Zacatín', 'source.porras-protocolos-1544-1551', '253', 'eje probable', 'probable street axis'],
    ['c1800', 'urban.granada-extent', 'Perímetro urbano de Dalmau', 'Granada', 'Granada', 'source.dalmau-ribera-1796', 'MR/45/1', 'el borde de Granada', 'edge of Granada'],
    ['c1800', 'urban.albaicin', 'Albayzín de Dalmau', 'Albaicín', 'Albaicín', 'source.dalmau-ribera-1796', 'MR/45/1', 'caminos de Fajalauza', 'Fajalauza roads'],
    ['c1800', 'urban.lower-medina', 'Medina baja de Dalmau', 'Ciudad baja', 'Lower town', 'source.dalmau-ribera-1796', 'MR/45/1', 'sector aproximado', 'approximate sector'],
    ['c1800', 'gate.fajalauza', 'Fajalauza en el plano de Dalmau', 'Puerta de Fajalauza', 'Fajalauza Gate', 'source.dalmau-ribera-1796', 'MR/45/1', 'paso probable', 'probable passage'],
    ['c1800', 'walls.albaicin-north', 'Cerca de las huertas de Fajalauza', 'Cerca del Albaicín', 'Albaicín wall', 'source.dalmau-ribera-1796', 'MR/45/1', 'trazado aproximado', 'approximate alignment'],
    ['c1850', 'urban.albaicin', 'Albayzín', 'Albaicín', 'Albaicín', 'source.del-cid-cartografia', '1.101', 'terrenos de cultivo', 'transition into cultivation'],
    ['c1850', 'quarter.axares', 'Rosal de San Pedro', 'San Pedro', 'San Pedro', 'source.junta-rosal-san-pedro', '1842', 'núcleo de San Pedro', 'core of San Pedro'],
    ['c1850', 'land.huertas-san-anton', 'Fígares', 'Huertas de San Antón', 'San Antón market gardens', 'source.garcia-pulido-catastros-2016', '53', 'parcelas cultivadas', 'cultivated plots'],
    ['c1800', 'quarter.san-lazaro', 'Barrio de San Lázaro', 'San Lázaro', 'San Lázaro', 'source.dalmau-ribera-1796', 'MR/45/1', 'límite con los barrios vecinos', 'division from neighboring districts'],
    ['c1800', 'quarter.albayyazin', 'Barrio de El Salvador', 'El Salvador', 'El Salvador', 'source.dalmau-ribera-1796', 'MR/45/1', 'límite con los barrios vecinos', 'division from neighboring districts'],
    ['c1800', 'quarter.san-matias', 'Barrio de San Matías', 'San Matías', 'San Matías', 'source.dalmau-ribera-1796', 'MR/45/1', 'límite con los barrios vecinos', 'division from neighboring districts'],
    ['c1850', 'quarter.san-lazaro', 'Barrio de San Lázaro', 'San Lázaro', 'San Lázaro', 'source.ign-planimetria-granada', '1867–1868', 'calle Real', 'Calle Real'],
    ['c1850', 'quarter.san-anton', 'Barrio de San Antón', 'San Antón', 'San Antón', 'source.del-cid-cartografia', '71–72', 'huertas exteriores', 'outer market gardens'],
    ['c1850', 'quarter.san-luis', 'Barrio de San Luis', 'San Luis', 'San Luis', 'source.del-cid-cartografia', '1.101', 'subida a Fajalauza', 'ascent to Fajalauza'],
    ['c1850', 'quarter.alfajjarin', 'Calle Molinos del Realejo', 'Realejo', 'Realejo', 'source.amgr-realejo-molinos', 'C.03656.00015', 'núcleo del barrio', 'core of the neighborhood'],
    ['c1850', 'quarter.antequeruela', 'Callejones de la Antequeruela', 'Antequeruela', 'Antequeruela', 'source.amgr-antequeruela-1849', 'C.00006.00102', 'núcleo de la ladera', 'hillside settlement'],
    ['c1850', 'quarter.ramla', 'Calle Gracia', 'La Magdalena', 'La Magdalena', 'source.junta-paz-10', 'Mesones', 'núcleo edificado', 'built core'],
    ['c1850', 'urban.lower-medina', 'Medina baja de Contreras', 'Ciudad baja', 'Lower town', 'source.amgr-cartografia-9-1853', '1853', 'sector aproximado', 'approximate sector'],
    ['c1850', 'gate.alhambra-justice', 'Puerta Judiciaria de Contreras', 'Puerta de la Justicia', 'Justice Gate', 'source.amgr-cartografia-9-1853', '1853', 'paso probable', 'probable passage'],
    ['c1850', 'walls.alhambra-perimeter', 'Cortina de la Puerta Judiciaria', 'Muralla de la Alhambra', 'Alhambra wall', 'source.amgr-cartografia-9-1853', '1853', 'trazado aproximado', 'approximate alignment'],
    ['c1800', 'route.elvira-axis', 'Camino de Elvira a Plaza Nueva', 'Calle de Elvira', 'Elvira Street', 'source.dalmau-ribera-1796', 'MR/45/1', 'aproxima el eje', 'approximates the centre'],
    ['c1800', 'route.zacatin-axis', 'Zacatín del plano de Dalmau', 'Zacatín', 'Zacatín', 'source.dalmau-ribera-1796', 'MR/45/1', 'eje probable', 'probable centreline'],
    ['c1100', 'religious.medina-great-mosque', 'Minbar de Ibn Tawba', 'Mezquita aljama', 'Congregational mosque', 'source.ugr-aljama-mosque-2004', '40–41', 'El punto sitúa', 'The point locates'],
    ['c1100', 'water.acequia-axares', 'Riego del arrabal de Axares', 'Acequia de Axares', 'Axares Canal', 'source.ujaen-water-route-2025', '135', 'trazado aproximado', 'approximate course'],
    ['c1100', 'route.darro-axis', 'Paso de Ibn Tawba', 'Acceso del Darro', 'Darro approach', 'source.morales-santa-ana-2011', 'P. 2', 'punto aproxima', 'approximate right-bank approach'],
    ['c1100', 'route.elvira-axis', 'Zanaqat Ilbīra', 'Calle Elvira', 'Elvira Street', 'source.vilchez-elvira', 'fig. 3', 'trazado probable', 'probable course'],
    ['c1100', 'quarter.garnata-al-yahud', 'Realejo', 'Garnata al-Yahud', 'Garnata al-Yahud', 'source.vilchez-elvira', 'Fig. 1', 'delimitación discutida', 'disputed extent'],
    ['c1100', 'water.banuelo', 'El Bañuelo', 'Baño del Nogal', 'Walnut Tree Baths', 'source.lindez-banuelo', '60–61', 'sitúa con seguridad', 'securely locate'],
    ['c1100', 'walls.axares-inner', 'E-007', 'Muralla de Axares', 'Axares wall', 'source.rull-victoria-axares-2006', 'fig. 1', 'posición sobre la calle es aproximada', 'position on the street is approximate'],
    ['c1100', 'walls.medina-lower', 'E-76', 'Muralla de la medina baja', 'Lower medina wall', 'source.laurel-alta-boqueron', 'fig. 23', 'situar con probabilidad', 'probable position'],
    ['c1800', 'gate.molinos', 'Puerta de Güéjar', 'Puerta de los Molinos', 'Molinos Gate', 'source.junta-hoteles-belen-2020', 'P. 4', 'de forma aproximada', 'approximate course'],
    ['c1850', 'civic.maristan', 'Casa de la Moneda', 'Maristán', 'Maristán', 'source.patronato-maristan-recorrido-2022', 'Enríquez', 'contorno probable', 'probable outline'],
  ]) {
    test(`finds ${period} geometry for ${query} and its source in ${locale}`, async ({ page }) => {
      await useLocalBasemap(page)
      await page.goto(`?period=${period}&lang=${locale}`)
      const es = locale === 'es'
      const name = es ? esName : enName
      const label = es ? 'Buscar en la Granada histórica' : 'Search historical Granada'
      const search = page.getByRole('combobox', { name: label })
      if (!await search.isVisible()) await page.getByRole('button', { name: label }).click()
      await search.fill(query)
      await page.getByRole('option').filter({ hasText: name }).click()
      await expect(page).toHaveURL(new RegExp(`feature=${id.replaceAll('.', '\\.')}`))
      const drawer = page.locator('.feature-drawer')
      const heading = drawer.getByRole('heading', { name, exact: true })
      await expect(heading).toBeVisible()
      await expect(drawer).toContainText(es ? esConfidence : enConfidence)
      await expect(drawer).toContainText(locator)
      const title = sources.find(entry => entry.id === reference)!.title
      await drawer.getByRole('button', { name: title, exact: true }).click()
      await expect(page.locator(`[data-source-id="${reference}"] summary`)).toBeFocused()
      await page.keyboard.press('Escape')
      const chooser = drawer.getByRole('combobox')
      await chooser.selectOption('c1492')
      await expect(drawer).not.toContainText(es ? esConfidence : enConfidence)
      await chooser.selectOption(period)
      await expect(heading).toBeVisible()
    })
  }

  test(`compares the Realejo cemetery before and after closure in ${locale}`, async ({ page }) => {
    await useLocalBasemap(page)
    await page.goto(`?period=c1550&feature=burial.fajjarin-assal&lang=${locale}`)
    const drawer = page.locator('.feature-drawer')
    const absence = drawer.getByRole('heading', { name: locale === 'es' ? 'Ausencia documentada' : 'Documented absence' })
    await expect(absence).toBeVisible()
    await expect(drawer.getByText(/1513/).first()).toBeVisible()
    for (const id of ['source.junta-porteria-santo-domingo-2012', 'source.junta-belen-2008']) {
      const source = sources.find(entry => entry.id === id)!
      await drawer.getByRole('button', { name: source.title, exact: true }).click()
      await expect(page.locator(`[data-source-id="${id}"] summary`)).toBeFocused()
      await page.keyboard.press('Escape')
    }
    const chooser = drawer.getByRole('combobox')
    await chooser.selectOption('c1492')
    await expect(absence).toHaveCount(0)
    await chooser.selectOption('c1550')
    await expect(absence).toBeVisible()
  })

  test(`compares the gate, square, and madrasa across public stops in ${locale}`, async ({ page }) => {
    const es = locale === 'es'
    await useLocalBasemap(page)
    await page.goto(`?period=c1800&feature=gate.bib-rambla&lang=${locale}`)
    const drawer = page.locator('.feature-drawer')
    const chooser = drawer.getByRole('combobox')
    await expect(drawer.getByText(/1873–1884/)).toBeVisible()
    await expect(page.locator('.map-status')).toHaveCount(0)
    const canvas = page.locator('.maplibregl-canvas')
    const original = await canvas.elementHandle()
    await chooser.selectOption('c1850')
    await expect(drawer.getByText(es ? /El Patronato sitúa su derribo/ : /Patronato dates its demolition/)).toBeVisible()
    expect(await canvas.evaluate((current, first) => current === first, original)).toBe(true)
    await page.reload()
    await expect(chooser).toHaveValue('c1850')
    await page.goto(`?period=c1550&lang=${locale}`)
    const label = es ? 'Buscar en la Granada histórica' : 'Search historical Granada'
    const search = page.getByRole('combobox', { name: label })
    if (!await search.isVisible()) await page.getByRole('button', { name: label }).click()
    await search.fill('Bib-Rambla')
    await page.getByRole('option', { name: es ? /Plaza de Bib-Rambla/ : /Bib-Rambla Square/ }).click()
    await expect(drawer.getByRole('heading', { name: es ? 'Plaza de Bib-Rambla' : 'Bib-Rambla Square' })).toBeVisible()
    await expect(drawer.locator('.drawer-lede').first()).toContainText(es ? 'contorno aproximado' : 'approximate outline')
    const planTitle = sources.find(entry => entry.id === 'source.bibarrambla-osuna-plan')!.title
    await drawer.getByRole('button', { name: planTitle, exact: true }).click()
    await expect(page.locator('[data-source-id="source.bibarrambla-osuna-plan"] summary')).toBeFocused()
    await page.keyboard.press('Escape')
    await chooser.selectOption('c1492')
    await expect(drawer.getByRole('heading', { name: es ? /Plaza de Bib-Rambla/ : /Bib-Rambla Square/ })).toBeVisible()
    await page.goto(`?period=c1492&lang=${locale}`)
    if (!await search.isVisible()) await page.getByRole('button', { name: label }).click()
    await search.fill('Bibarrambla')
    await page.getByRole('option', { name: es ? /Plaza de Bib-Rambla/ : /Bib-Rambla Square/ }).click()
    await expect(drawer.locator('.drawer-lede').first()).toContainText(es ? 'límite occidental probable' : 'probable western limit')
    const excavationTitle = sources.find(entry => entry.id === 'source.bibarrambla-12-excavation')!.title
    await drawer.getByRole('button', { name: excavationTitle, exact: true }).click()
    await expect(page.locator('[data-source-id="source.bibarrambla-12-excavation"] summary')).toBeFocused()
    await page.keyboard.press('Escape')
    await chooser.selectOption('c1800')
    await expect(drawer.locator('.drawer-lede').first()).toContainText('1796')
    const engraving = sources.find(entry => entry.id === 'source.dalmau-ribera-1796')!
    await drawer.getByRole('button', { name: engraving.title, exact: true }).click()
    await expect(page.locator(`[data-source-id="${engraving.id}"] summary`)).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(chooser).toHaveValue('c1800')
    await chooser.selectOption('c1850')
    await expect(drawer.locator('.drawer-lede').first()).toContainText('1853')
    await expect(drawer.getByRole('link', { name: /6946802VG4164F/ })).toBeVisible()
    await page.goto(`?period=c1100&feature=religious.madraza-yusufiyya&lang=${locale}`)
    await expect(drawer.getByRole('heading', { name: es ? 'Ausencia documentada' : 'Documented absence' })).toBeVisible()
    await expect(drawer.getByText(/1349/)).toBeVisible()
    await drawer.locator('.drawer-catalog-links button').click()
    await expect(page.locator('[data-source-id="source.ugr-madraza"] summary')).toBeFocused()
  })
}
