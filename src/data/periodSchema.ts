import { z } from 'zod'
import { FEATURE_CATEGORIES, featureIdSchema, sourceIdSchema, periodIdSchema, localizedLabelSchema } from './schema.ts'

export const PERIOD_STATUS_VALUES = ['none', 'published', 'research', 'retired'] as const

const coordinatesSchema = z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)])

export const periodDefinitionSchema = z
  .object({
    id: periodIdSchema,
    representative_year: z.number().int(),
    evidence_window: z.object({
      from_year: z.number().int(),
      to_year: z.number().int(),
    }),
    status: z.enum(PERIOD_STATUS_VALUES),
    source_access: z.enum(['public', 'internal']),
    featured_sources: z.array(z.object({
      source_id: sourceIdSchema,
      label: localizedLabelSchema,
    })).optional(),
    located_sites: z.array(z.strictObject({
      publication_status: z.literal('publishable'),
      place_id: featureIdSchema,
      source_id: sourceIdSchema,
      phase: localizedLabelSchema.optional(),
      note: localizedLabelSchema,
      point_use: z.strictObject({
        name: localizedLabelSchema,
        category: z.enum(FEATURE_CATEGORIES),
        subtype: z.string().min(1),
        parcel: z.strictObject({
          reference: z.string().regex(/^[A-Z0-9]{14}$/),
          coordinates: coordinatesSchema,
        }).optional(),
      }).optional(),
      excavation: z.strictObject({
        name: localizedLabelSchema,
        category: z.enum(FEATURE_CATEGORIES),
        aliases: z.array(z.string().min(1)),
        parcel_reference: z.string().regex(/^[A-Z0-9]{14}$/),
        parcel_record: z.url(),
        coordinate_record: z.url().optional(),
        coordinates: coordinatesSchema,
        extent: localizedLabelSchema,
      }).optional(),
    }).refine(site => !(site.excavation && site.point_use), 'El punto solo puede tener una representación.')).optional(),
    coverage: localizedLabelSchema,
    label: localizedLabelSchema,
    short_label: localizedLabelSchema,
    interpretation: localizedLabelSchema,
  })
  .superRefine((period, context) => {
    if (period.id !== `c${period.representative_year}`) {
      context.addIssue({ code: 'custom', path: ['id'], message: 'El ID debe coincidir con el año representativo.' })
    }
    const sites = period.located_sites?.map(site => site.place_id) ?? []
    const featured = period.featured_sources?.map(source => source.source_id) ?? []
    if (sites.length !== new Set(sites).size || featured.length !== new Set(featured).size) {
      context.addIssue({ code: 'custom', message: 'Lugar o fuente destacada duplicados en el periodo.' })
    }
    if (period.evidence_window.from_year > period.evidence_window.to_year) {
      context.addIssue({
        code: 'custom',
        path: ['evidence_window'],
        message: 'La ventana documental debe comenzar antes de terminar.',
      })
    }
    if (
      period.representative_year < period.evidence_window.from_year
      || period.representative_year > period.evidence_window.to_year
    ) {
      context.addIssue({
        code: 'custom',
        path: ['representative_year'],
        message: 'El año representativo debe quedar dentro de la ventana documental.',
      })
    }
  })

export const periodRegistrySchema = z.object({
  default_period_id: z.literal('c1492'),
  periods: z.array(periodDefinitionSchema).min(1),
}).superRefine(({ periods, default_period_id }, context) => {
  const ids = new Set<string>()
  for (const [index, period] of periods.entries()) {
    if (ids.has(period.id)) {
      context.addIssue({ code: 'custom', path: ['periods', index, 'id'], message: 'ID de periodo duplicado.' })
    }
    ids.add(period.id)
  }
  if (!periods.some(period => period.id === default_period_id && period.status === 'published')) {
    context.addIssue({ code: 'custom', path: ['default_period_id'], message: 'El periodo predeterminado requiere una reconstrucción publicada.' })
  }
})

export type PeriodDefinition = z.infer<typeof periodDefinitionSchema>
export type PeriodRegistry = z.infer<typeof periodRegistrySchema>
