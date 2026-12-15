import { checks, type Check } from './checks'
import { stories, type Story } from './stories'

export type Weed = Check | Story
export const weeds: Weed[] = [...stories, ...checks]
export const plots = [0, 1, 2].map(bed => weeds.filter(weed => weed.bed === bed))

export type Plot = {
  check: Weed
  phase: 'weed' | 'seed' | 'bloom' | 'sprout'
  seconds: number
}

export type GardenState = {
  rules: string[]
  beds: Plot[]
  notice: string
}

export const storageKey = 'dk-garden-v2'
const legacyIds = ['weed', 'oracle', 'racer']

export const visitors = [
  { at: 1, sprite: 'monarch', butterfly: true, style: '', arrival: 'A monarch found your daisies.' },
  { at: 3, sprite: 'ladybird', arrival: 'Look for a ladybird among the daisies.' },
  { at: 5, sprite: 'robin', arrival: 'A robin has landed on the fence.' },
  { at: 8, sprite: 'bluebell', butterfly: true, style: 'blue', arrival: 'A blue butterfly has joined the monarch.' },
  { at: 10, sprite: 'rabbit', arrival: 'A rabbit has turned up by the apple tree.' },
  { at: weeds.length, sprite: 'monarch', butterfly: true, style: 'last', arrival: 'Your garden is in full bloom.' },
]

export function readRules(): string[] {
  try {
    const saved = localStorage.getItem(storageKey)
    const ids: unknown = JSON.parse(saved ?? localStorage.getItem('dk-garden-v1') ?? '[]')
    if (!Array.isArray(ids)) return []
    // The original garden stored the three plot numbers. Species IDs stay
    // stable if either the art or the presentation order changes.
    const keys = saved === null ? ids.filter(Number.isInteger).map(i => legacyIds[i]) : ids
    return weeds.filter(c => keys.includes(c.id)).map(c => c.id)
  } catch {
    return []
  }
}

export function startGarden(rules: string[]): GardenState {
  const beds = plots.map((species, i): Plot => {
    const protectedPlant = species.find(c => rules.includes(c.id))
    // Returning players with only older checks get the new opening scenes too.
    if (protectedPlant && 'agent' in protectedPlant) return { check: protectedPlant, phase: 'bloom', seconds: 4 }
    return { check: species[0], phase: 'weed', seconds: 16 + i * 8 }
  })
  return { rules, beds, notice: '' }
}

function nextSpecies(check: Weed, rules: string[]) {
  const species = plots[check.bed]
  const start = species.indexOf(check)
  for (let offset = 1; offset < species.length; offset++) {
    const candidate = species[(start + offset) % species.length]
    if (!rules.includes(candidate.id)) return candidate
  }
}

export function hasNextRun(garden: GardenState) {
  return garden.beds.some(({ check, phase }) => phase === 'seed' || phase === 'sprout' || nextSpecies(check, garden.rules))
}

export function tend(garden: GardenState, check: Weed, permanent: boolean): GardenState {
  const rules = permanent ? [...new Set([...garden.rules, check.id])] : garden.rules
  const beds = [...garden.beds]
  beds[check.bed] = permanent
    ? { check, phase: 'bloom', seconds: 4 }
    : { check, phase: 'seed', seconds: 6 }
  return { rules, beds, notice: '' }
}

// Retry just this scene without advancing the other beds.
export function retry(garden: GardenState, story: Story): GardenState {
  const beds = [...garden.beds]
  beds[story.bed] = { check: story, phase: 'weed', seconds: 24 }
  return { ...garden, beds }
}

// Each bed runs its own small simulation. A one-off fix always gets the
// exact same failure on its next run. A rule removes it from the rotation.
export function advance(garden: GardenState, manual = false, held: number[] = []): GardenState {
  let notice = garden.notice
  const beds = garden.beds.map((plot, bed): Plot => {
    const { check, phase, seconds } = plot
    if (!manual && phase === 'weed' && held.includes(bed)) return plot
    if (!manual && seconds > 1) return { ...plot, seconds: seconds - 1 }

    if (phase === 'seed' || phase === 'sprout') {
      if (phase === 'seed') notice = check.name + ' grew back. Try planting a rule.'
      return { check, phase: 'weed', seconds: 24 }
    }
    const next = nextSpecies(check, garden.rules)
    if (!next) return plot
    return manual
      ? { check: next, phase: 'weed', seconds: 16 + bed * 8 }
      : { check: next, phase: 'sprout', seconds: 2 }
  })
  return { rules: garden.rules, beds, notice }
}
