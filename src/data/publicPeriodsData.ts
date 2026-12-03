import publicStatesRaw from '../../data/periods/public-states.json?raw'
import type { PublicPeriodState } from './publicPeriodSchema'
import { historicalFeatureCollection } from './historicalData'
import { defaultPeriodId } from './periods'
import { indexPublicPeriods } from './publicPeriodIndex'

export const publicPeriodData = indexPublicPeriods(JSON.parse(publicStatesRaw) as PublicPeriodState[],
  new Map(historicalFeatureCollection.features.map(f => [f.id, f.geometry])), defaultPeriodId)
