import { z } from 'zod'
import { CONFIDENCE_VALUES, FEATURE_CATEGORIES, featureIdSchema, geometrySchema, localizedLabelSchema, periodIdSchema, sourceIdSchema } from './schema.ts'

const common = {
  period_id: periodIdSchema,
  place_id: featureIdSchema,
  publication_status: z.literal('publishable'),
  name: localizedLabelSchema,
  aliases: z.array(z.string().min(1)),
  evidence: localizedLabelSchema,
  citations: z.array(z.strictObject({ source_id: sourceIdSchema, locator: localizedLabelSchema })).min(1),
}

export const publicPeriodStateSchema = z.discriminatedUnion('state', [
  z.strictObject({
    ...common, state: z.literal('mapped'), audit_status: z.literal('verified'),
    mapped_detail: localizedLabelSchema.optional(),
    covered_parts: z.array(z.number().int().nonnegative()).min(1).optional(),
    category: z.enum(FEATURE_CATEGORIES), subtype: z.string().min(1), use: localizedLabelSchema,
    confidence: z.enum(CONFIDENCE_VALUES),
    geometry: z.union([geometrySchema, z.strictObject({ reuse_from: periodIdSchema })]),
  }),
  z.strictObject({ ...common, state: z.literal('unmapped') }),
  z.strictObject({ ...common, state: z.literal('absent') }),
]).refine(record => {
  if (record.state !== 'mapped' || !record.covered_parts) return true
  const geometry = record.geometry
  return 'type' in geometry && geometry.type === 'MultiLineString'
    && record.covered_parts.every(index => index < geometry.coordinates.length)
}, 'Covered reaches require valid indices into a MultiLineString')

export type PublicPeriodState = z.infer<typeof publicPeriodStateSchema>
