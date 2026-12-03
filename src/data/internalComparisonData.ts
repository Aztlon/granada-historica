import areasRaw from '../../data/research/c1550/areas.geojson?raw'
import linesRaw from '../../data/research/c1550/lines.geojson?raw'
import { milestone, signoffs, status, updated_on } from '../../data/research/c1550/m10.5-candidate.json'
import candidateItems from 'virtual:candidate-items'
import researchPresentationsRaw from '../../data/research/c1550/entity-presentations.json?raw'
import titleDecisionsRaw from '../../data/research/c1550/period-title-decisions.json?raw'
import pointsRaw from '../../data/research/c1550/points.geojson?raw'
import { publicEntityPresentations } from './entityPresentation'
import type { InternalComparisonDataset } from './internalComparisonTypes'
import { getPeriodDefinition } from './periods'
import {
  entityPresentationRegistrySchema,
  periodTitleDecisionRegistrySchema,
} from './entityPresentation'
import {
  M10_5_FEATURE_IDS,
  c1550M10_5CandidateSchema,
  periodFeatureCollectionSchema,
} from './temporalSchema'

const collections = [pointsRaw, linesRaw, areasRaw].map((raw) =>
  periodFeatureCollectionSchema.parse(JSON.parse(raw)),
)
// The build validates the complete research manifest. Load only fields used by the comparison.
const fields = c1550M10_5CandidateSchema.shape
const researchPresentations = entityPresentationRegistrySchema.parse(JSON.parse(researchPresentationsRaw))
const titleDecisions = periodTitleDecisionRegistrySchema.parse(JSON.parse(titleDecisionsRaw))
const period = getPeriodDefinition('c1550')

const featuresById = new Map(
  collections.flatMap((collection) => collection.features).map((feature) => [feature.id, feature]),
)
const reviewItemsById = new Map(fields.items.parse(candidateItems).map((item) => [item.feature_id, item]))

export const internalComparisonDataset: InternalComparisonDataset = {
  milestone: fields.milestone.parse(milestone),
  period,
  reviewStatus: fields.status.parse(status),
  reviewUpdatedOn: fields.updated_on.parse(updated_on),
  signoffs: fields.signoffs.parse(signoffs),
  presentations: [...publicEntityPresentations, ...researchPresentations.presentations],
  titleDecisions: titleDecisions.decisions,
  records: M10_5_FEATURE_IDS.map((featureId) => {
    const feature = featuresById.get(featureId)
    const item = reviewItemsById.get(featureId)
    if (!feature || !item) {
      throw new Error(`El candidato M10.5 no puede cargar la entidad ${featureId}.`)
    }
    return { feature, review: item }
  }),
}
