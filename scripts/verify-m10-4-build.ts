import { readdir, readFile, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { basename, resolve } from 'node:path'
import ts from 'typescript'
import { packAssociation } from '../src/data/catalogEncoding.ts'
import { deepStrictEqual } from 'node:assert/strict'
import { buildSourceIndexes } from './place-period-sources.ts'
import candidate from '../data/research/c1550/m10.5-candidate.json' with { type: 'json' }
import manifest from '../data/research/c1550/manifest.json' with { type: 'json' }

const isInternal = process.argv.includes('--internal')
const outputDirectory = resolve(isInternal ? 'dist-internal' : 'dist')
const files = await listFiles(outputDirectory)
const javascript = files.filter((path) => path.endsWith('.js'))
const privateDataChunk = javascript.find((path) => path.includes('internalComparisonData-'))
const candidateMarkers = candidate.items.flatMap(item => [
  `c1550.${item.feature_id}`, item.content.es.summary, item.content.en.summary,
  item.geometry_review.overlap_resolution.es, item.geometry_review.overlap_resolution.en,
])

// Compare the emitted records, including which source owns each claim and place.
const catalogChunk = javascript.find(path => /^SourceCatalog-.*\.js$/.test(basename(path)))
if (!catalogChunk) throw new Error('Falta el catálogo público de fuentes en la compilación.')
const catalogScript = ts.createSourceFile(catalogChunk, await readFile(catalogChunk, 'utf8'), ts.ScriptTarget.Latest)
const { catalog } = buildSourceIndexes()
function verifyCatalog(node: ts.Node): boolean {
  if (ts.isObjectLiteralExpression(node) && node.properties.some(prop =>
    prop.name && ts.isStringLiteralLike(prop.name) && Object.hasOwn(catalog, prop.name.text))) {
    deepStrictEqual(readCatalogLiteral(node), Object.fromEntries(
      Object.entries(catalog).map(([id, entries]) => [id, entries.map(packAssociation)]),
    ))
    return true
  }
  return ts.forEachChild(node, child => verifyCatalog(child) || undefined) ?? false
}
function readCatalogLiteral(node: ts.Node): unknown {
  if (ts.isStringLiteralLike(node)) return node.text
  if (node.kind === ts.SyntaxKind.NullKeyword) return null
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readCatalogLiteral)
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.map(prop => {
    if (!ts.isPropertyAssignment(prop) || !(ts.isIdentifier(prop.name) || ts.isStringLiteralLike(prop.name)))
      throw new Error('Propiedad inesperada en el catálogo compilado.')
    return [prop.name.text, readCatalogLiteral(prop.initializer)]
  }))
  throw new Error(`Valor inesperado en el catálogo compilado: ${ts.SyntaxKind[node.kind]}`)
}
if (!verifyCatalog(catalogScript)) throw new Error('No se encontraron fuentes auditadas en el catálogo compilado.')
const associations = Object.values(catalog).reduce((count, entries) => count + entries.length, 0)
console.log(`Catálogo compilado verificado: ${Object.keys(catalog).length} fuentes y ${associations} asociaciones auditadas.`)

if (isInternal) {
  if (!privateDataChunk) throw new Error('La compilación interna no contiene el fragmento de datos M10.4.')
  const chunk = await readFile(privateDataChunk, 'utf8')
  for (const marker of candidateMarkers) {
    if (!chunk.includes(marker)) throw new Error(`Falta contenido del candidato M10.5 en el fragmento interno: ${marker}`)
  }
  const scripts = await Promise.all(javascript.map(path => readFile(path, 'utf8')))
  if (!scripts.some(script => script.includes('Internal review · not for publication'))) {
    throw new Error('Falta el aviso de revisión en la compilación interna.')
  }
  const javascriptBytes = (await Promise.all(javascript.map(async (path) => (await stat(path)).size)))
    .reduce((sum, size) => sum + size, 0)
  if (javascriptBytes > 2_750_000) {
    throw new Error(`La compilación interna supera el presupuesto JavaScript de 2,75 MB: ${javascriptBytes} bytes.`)
  }
  const privateDataBytes = (await stat(privateDataChunk)).size
  if (privateDataBytes > 375_000) {
    throw new Error(`El fragmento privado c. 1550 supera el presupuesto de 375 KB: ${privateDataBytes} bytes.`)
  }
  console.log(`Compilación interna M10.5 verificada: ${javascript.length} archivos JS, ${javascriptBytes} bytes; fragmento privado ${privateDataBytes} bytes.`)
} else {
  if (privateDataChunk) throw new Error('La compilación pública contiene el fragmento privado M10.4.')
  const deferred = new Set(candidate.inventory_decisions
    .filter(item => item.decision === 'content_ready_geometry_deferred').map(item => item.feature_id))
  const markers = new Set(candidateMarkers)
  const reviewPaths = [manifest.source_review_path, manifest.source_review_2_path, manifest.source_review_3_path, manifest.source_review_4_path]
  for (const path of reviewPaths) {
    const tranche = JSON.parse(await readFile(path, 'utf8'))
    for (const item of tranche.items) {
      if (!deferred.delete(item.feature_id)) continue
      markers.add(item.content.es.summary)
      markers.add(item.content.en.summary)
    }
  }
  if (deferred.size) throw new Error(`Falta la ficha de texto aplazada: ${[...deferred].join(', ')}`)

  // Static files copied into dist bypass the client module graph.
  const researchFiles = await listFiles(resolve('data/research'))
  const researchHashes = new Map(await Promise.all(researchFiles.map(async path =>
    [createHash('sha256').update(await readFile(path)).digest('hex'), path] as const)))
  for (const path of files) {
    const bytes = await readFile(path)
    const original = researchHashes.get(createHash('sha256').update(bytes).digest('hex'))
    if (original) throw new Error(`La compilación pública contiene una copia de ${original}: ${path}`)
    for (const marker of markers) {
      if (bytes.includes(marker)) throw new Error(`Contenido de revisión c. 1550 en ${path}: ${marker}`)
    }
  }
  console.log('Compilación pública verificada: catálogo auditado separado de archivos de investigación, variantes geométricas y textos de revisión c. 1550.')
}

async function listFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(async (entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? listFiles(path) : [path]
  }))).flat()
}
