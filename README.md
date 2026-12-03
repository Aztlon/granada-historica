# Granada Histórica

**Español** | [English](README.en.md)

Granada Histórica permite explorar la ciudad hacia **1100, 1492, 1550, 1800 y
1850**. La reconstrucción de 1492 reúne 58 geometrías revisadas. En los demás
periodos se pueden consultar excavaciones, lugares documentados y planos de
archivo. El botón **Fuentes** permite buscar entre las 151 obras auditadas o
consultar solo las que documentan el año seleccionado.
[Abrir el atlas](https://aztlon.github.io/granada-historica/) · [Cobertura por periodo](docs/MULTI-PERIOD-ATLAS-PLAN.md#job-5c-public-release)

El mapa pretende explicar no solo qué pudo haber ocupado un lugar, sino también
con qué grado de certeza se conocen su ubicación y su fecha, qué pruebas
respaldan la reconstrucción, qué sucedió después de 1492 y qué existe allí en la
actualidad.

## Estado del proyecto

Se han completado los hitos **M0 — Especificación y configuración del
repositorio**, **M1 — Estructura funcional del mapa**, **M2 — Sistema de datos
históricos**, **M3 — Morfología histórica**, **M4 — Primer conjunto de datos
revisado**, **M5 — Búsqueda, comparación y acabado** y **M6 — Revisión pública
de la prueba de concepto**. La versión v0.1 está lista como prueba de concepto
pública. La aplicación representa
ahora datos GeoJSON históricos validados sobre un mapa interactivo de Granada,
distingue categorías y niveles de certeza espacial, admite búsqueda normalizada,
controles de comparación, filtrado y selección mediante URL, y muestra en la
ficha de cada elemento su contexto histórico, procedencia, testimonios del
nombre, estado de conservación y citas.

M7 dispone ya de una implementación de previsualización: una ruta bilingüe de
cinco paradas entre Bibarrambla y la antigua Mezquita Mayor, enlaces duraderos,
códigos QR y fichas de lugar. El mapa general ofrece además localización en
tiempo real, procesada en el dispositivo y compartida con la ruta piloto.
Permanece oculta de la navegación principal y marcada `noindex` hasta completar
la revisión histórica e inglesa, la comprobación de campo, la accesibilidad y el
acuerdo de mantenimiento. Las reconstrucciones visuales y la realidad aumentada
siguen fuera de este piloto.
Consulte la [hoja de ruta](docs/ROADMAP.md) y la [especificación](docs/SPEC.md).

El segundo estado temporal ya está acordado: **Granada, c. 1550 — La ciudad
morisca y renacentista**. Se interpretará mediante una ventana documental
aproximada de 1540–1560 y mostrará la transformación cristiana e imperial sin
borrar la continuidad de la ciudad morisca anterior a 1568. La decisión, su
alcance y las consecuencias para el modelo de datos se documentan en
[ADR 0002](docs/decisions/0002-second-period-c1550.md). Su investigación e
implementación pertenecen a M10; no forman parte todavía del conjunto público
c. 1492.

La preparación de M10 ya cuenta con un
[inventario de investigación](docs/C1550-RESEARCH.md) validado: cubre los 58
elementos actuales, registra 23 candidatos nuevos y mantiene todas las
hipótesis de c. 1550 fuera de la aplicación pública. El
[diseño de la migración temporal](docs/C1550-ARCHITECTURE.md) separa entidades
estables, estados por periodo y geometrías auditadas por fecha.
M10.1 ya reproduce c. 1492 en paralelo como 70 entidades estables, 58 estados
geográficos y 58 auditorías identificadas por periodo, con pruebas de paridad
exacta y sin cambiar la aplicación pública.
M10.2 añade un [paquete GIS privado c. 1550](docs/C1550-GIS.md), ampliado por
M10.3 a 17 geometrías. El
[corte vertical de ocho entidades](docs/M10-3-REVIEW.md) ya tiene contenido
bilingüe, afirmaciones citadas, relaciones y un control de aprobación
responsable; ninguna geometría se importa en la aplicación pública ni está
todavía verificada.
M10.5 reúne ahora 39 geometrías en un
[candidato interno coherente](docs/M10-5-CANDIDATE.md), clasifica los 78 registros
prioritarios del inventario y mantiene aplazados los polígonos urbanos y
demográficos no sustentados. Sus seis revisiones especialistas siguen pendientes.
Son funciones de revisión que pueden cubrirse dentro del proyecto, no una
dependencia de socios institucionales; la revisión histórica corresponde al
historiador responsable del proyecto.
El primer [tramo adicional de fuentes](docs/M10-5-SOURCE-TRANCHE-1.md)
desarrolla otras diez entidades con contenido bilingüe y citado sin añadir
geometrías especulativas. El
[segundo tramo](docs/M10-5-SOURCE-TRANCHE-2.md) hace lo mismo para diez puertas,
murallas, sistemas de agua y ejes heredados; el total content-ready asciende a
20. El [tercer tramo](docs/M10-5-SOURCE-TRANCHE-3.md) incorpora otras diez
entidades conectadas del Generalife, la Alhambra y la red hidráulica: ya hay 30
registros con contenido preparado. El
[cuarto tramo](docs/M10-5-SOURCE-TRANCHE-4.md) completa los diez registros
prioritarios antes intactos —puertas, cercas interiores, acequias y el eje de
los Molinos— y eleva el total a 40. La
[primera ola geométrica de bajo riesgo](docs/M10-5-GEOMETRY-WAVE-1.md) promueve
16 de esos registros a geometrías privadas `in_review`: seis puntos de sitio,
cuatro puertas, dos envolventes monumentales y cuatro ejes. La
[segunda ola controlada](docs/M10-5-GEOMETRY-WAVE-2.md) añade Fajalauza y cinco
ejes principales de acequia con controles y exclusiones explícitos; 18
registros content-ready permanecen deliberadamente sin geometría.

El conjunto de datos de trabajo contiene 58 elementos citados y publicables y
un nomenclátor histórico con 70 entradas. No se presupone que ninguno sea
espacialmente correcto: cada geometría debe superar la revisión registrada en
`data/geometry-audit.json` antes de mostrarse en el mapa público. Su morfología a
escala urbana incluye el Albaicín, la medina baja, la Alhambra y el Generalife;
los ríos Darro y Genil; las principales acequias, sistemas de murallas, puertas,
puentes y ejes de circulación; y una extensión urbana tardonazarí explícitamente
aproximada. Las etiquetas y los estilos de confianza están diseñados para
comunicar la forma de la ciudad antes de que el usuario abra un elemento
concreto.

La fase de corrección, la revisión M4 y la primera ampliación M6 han verificado
las 58 geometrías. La muralla de la medina baja se reconstruye a partir de una
secuencia documentada de calles actuales y referencias arqueológicas; el área de
la medina baja se deriva de ese recinto y de otros ejes revisados; y la extensión
urbana tardonazarí es la unión reproducible de los sectores verificados del
Albaicín, la medina baja y la Alhambra, en lugar de una envolvente dibujada a
mano. El primer conjunto de monumentos incorpora las dos mezquitas principales,
la Alcaicería, el Zacatín, el Corral del Carbón, el Maristán, El Bañuelo, la
Puerta de Guadix y la Puerta de los Tableros / Puente del Cadí, manteniendo los
restos conservados diferenciados de los puntos representativos y de las
reconstrucciones aproximadas.

Un segundo conjunto de estructura urbana añade seis barrios históricos
explícitamente aproximados: Alcazaba Qadima, Axares, Garnata al-Yahud, el barrio
de los Alfareros, Antequeruela y el barrio de la Loma. Sus etiquetas aparecen por
debajo de los sectores urbanos más amplios en la jerarquía informativa; se
conservan los nombres históricos cuando resultan útiles, mientras que las
descripciones en español y los hitos actuales hacen comprensible cada zona.

Una revisión posterior de los bordes urbanos oriental y meridional incorpora
al-Ramla, al-Bayyazin, la zona del cementerio Fajjarin/Assal y cuatro puertas
asociadas al recinto tardonazarí. También separa la muralla interior del
Mauror–Realejo de la muralla exterior, corrige Antequeruela y la relación entre
Alfareros y la Loma, y revisa el límite de la medina baja sin presentar como
exactos los tramos inciertos.

La primera ampliación M6 añade Aynadamar, Axares, Romayla, Cadí, Gorda, su ramal
del Realejo, Tarramonta, Arabuleila y la Acequia Real; el Puente del Carbón; los
ejes de circulación del Darro y de Molinos; y los recintos interiores de la
Alcazaba Qadima y Axares. El nomenclátor también conserva doce nombres
candidatos, controvertidos, descartados o no localizados sin inventar puntos en
el mapa para ellos. Una revisión posterior de la capa de aguas corrige Gorda,
Aynadamar, Axares/San Juan, Romayla, Bab al-Difaf y los trazados desplazados de
las murallas de la Alcazaba Qadima y Axares. Las murallas sucesivas indican ahora
si hacia 1492 eran recintos exteriores, interiores o palatinos.

La auditoría del 23 de septiembre de 2026 añade un registro afín reproducible
del plano fuente, corrige el abastecimiento de la Mezquita Mayor por Axares,
los cruces orientales del Genil y el Puente del Carbón, y reconstruye límites
compartidos entre los barrios. Las decisiones, discrepancias entre fuentes y
limitaciones se documentan en [la metodología](docs/WATER-NETWORK-METHOD.md).

Véase:

- [Especificación del producto](docs/SPEC.md)
- [Hoja de ruta de implementación](docs/ROADMAP.md)
- [Decisión sobre licencias](docs/decisions/0001-project-licensing.md)
- [Decisión sobre Granada c. 1550](docs/decisions/0002-second-period-c1550.md)
- [Inventario de investigación c. 1550](docs/C1550-RESEARCH.md)
- [Arquitectura multiperiodo](docs/C1550-ARCHITECTURE.md)
- [Gobernanza de revisión c. 1550](docs/C1550-REVIEW-GOVERNANCE.md)
- [Paquete GIS privado c. 1550](docs/C1550-GIS.md)
- [Candidato interno M10.5](docs/M10-5-CANDIDATE.md)
- [Primer tramo de fuentes M10.5](docs/M10-5-SOURCE-TRANCHE-1.md)
- [Segundo tramo de fuentes M10.5](docs/M10-5-SOURCE-TRANCHE-2.md)
- [Tercer tramo de fuentes M10.5](docs/M10-5-SOURCE-TRANCHE-3.md)
- [Área de trabajo de datos](data/README.md)
- [Flujo de trabajo SIG](gis/README.md)

## Principios

- Priorizar la utilidad histórica frente a la cartografía decorativa.
- Mostrar la incertidumbre en lugar de ocultarla tras una geometría precisa.
- Mantener legible la Granada actual para facilitar la comparación.
- Incluir las pruebas y citas en la interfaz de cada elemento.
- Utilizar formatos abiertos y portables y una arquitectura de sitio estático.
- Publicar únicamente elementos históricos revisados.

## Tecnologías

- Vite, React y TypeScript
- MapLibre GL JS
- GeoJSON en WGS84 (EPSG:4326) como formato canónico de los datos públicos
- QGIS en ETRS89 / UTM huso 30N (EPSG:25830) para la edición SIG
- Validación de datos compatible con Zod y pruebas con Vitest
- Despliegue en GitHub Pages mediante GitHub Actions

La prueba de concepto no requiere servidor, sistema de cuentas, suscripción SIG
de pago ni ningún formato de datos canónico propietario.

## Desarrollo local

Requisitos: Node.js 24 y npm. QGIS LTR también es necesario para la edición
cartográfica, pero no para el desarrollo habitual de la interfaz.

```sh
npm install
npm run dev
```

De forma predeterminada, Vite sirve el proyecto en
`http://localhost:5173/granada-historica/`.

La comparación interna entre 1492 y el candidato M10.5 de c. 1550 está desactivada
en el modo público, y sus datos privados quedan excluidos de la compilación
pública. Para abrir o comprobar exclusivamente esa superficie interna:

```sh
npm run dev:internal
npm run build:internal
npm run test:e2e:internal
```

La salida interna se escribe en `dist-internal/`, incluye `noindex,nofollow` en
tiempo de ejecución y no debe desplegarse. Consulte
[docs/M10-4-INTERNAL-COMPARISON.md](docs/M10-4-INTERNAL-COMPARISON.md).

Antes de enviar cambios, ejecute las mismas comprobaciones que utiliza la
integración continua:

```sh
npm run lint
npm run validate:data
npm test
npm run build
```

Copie `.env.example` como `.env.local` para sustituir la URL predeterminada del
estilo de mapa base compatible con MapLibre. No incluya nunca secretos de
proveedores en el repositorio.

Para crear el entorno cartográfico local en EPSG:25830 o exportar las ediciones
revisadas de QGIS a los archivos GeoJSON públicos en EPSG:4326:

```powershell
npm run gis:bootstrap
npm run gis:export
```

Consulte [gis/README.md](gis/README.md) antes de volver a generar un entorno que
contenga cambios sin exportar.

## Despliegue

El flujo de despliegue valida el conjunto de datos históricos, compila la
aplicación y publica `dist/` con cada envío a `main`. La URL del proyecto es:

`https://aztlon.github.io/granada-historica/`

## Estructura del repositorio

```text
docs/                 Especificación del producto, hoja de ruta y decisiones
data/geo/             GeoJSON canónico público de puntos, líneas y áreas
data/content/         Contenido extenso opcional de los elementos
gis/                  Flujo de trabajo y archivos de proyecto de QGIS
src/                  Código fuente de la aplicación web (desde M1)
public/assets/         Recursos estáticos públicos y reutilizables
scripts/               Herramientas de datos y compilación
.github/workflows/     Flujos de integración continua y despliegue
```

No deben incorporarse al repositorio escaneos de investigación restringidos ni
material de terceros sin licencia.

## Hitos

La prueba de concepto avanza desde la estructura funcional del mapa (M1),
pasando por el sistema validado de datos históricos y la morfología urbana,
hasta alcanzar al menos 30 elementos revisados y una fase pública de evaluación
de usabilidad. Los criterios detallados y las tareas dimensionadas como
incidencias se encuentran en [docs/ROADMAP.md](docs/ROADMAP.md).

## Contribuciones

Antes de aportar material histórico, lea los requisitos de metodología y
procedencia en [docs/SPEC.md](docs/SPEC.md). Cada elemento público debe tener un
identificador estable, niveles explícitos de confianza espacial y temporal,
procedencia de la geometría, al menos una cita accesible, estado de revisión
`publishable` y una entrada `verified` en la auditoría de geometrías.

Añada la geometría canónica al archivo correspondiente de `data/geo/`, registre
cada fuente citada en `data/sources.json` y documente la comprobación en
`data/geometry-audit.json`. Un elemento aparece en el mapa solo cuando tanto su
contenido como su geometría han superado la revisión; `npm run validate:data`
informa de identificadores, geometrías, citas, rangos de coordenadas, cobertura
de auditoría y requisitos de publicación que sean incorrectos.

No incorpore imágenes de fuentes, conjuntos de datos copiados ni geometrías
calcadas a menos que se hayan comprobado y registrado sus condiciones de
reutilización.

## Licencia

El código original del programa se distribuye bajo la licencia MIT. Los datos y
la documentación originales se distribuyen bajo la licencia Creative Commons
Reconocimiento 4.0 Internacional (CC BY 4.0). El material de terceros queda
excluido y sujeto a sus respectivas condiciones. Consulte [LICENSE](LICENSE)
para obtener más información.
