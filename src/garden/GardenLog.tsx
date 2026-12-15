import Icon from '../Icons'
import { stories } from './stories'
import { hasNextRun, weeds, type Weed, type GardenState, type Plot } from './ecosystem'
import snapshot from './snapshot.json'

type LogProps = {
  garden: GardenState
  saved: boolean
  inspect: (check: Weed) => void
  nextRun: () => void
  reset: () => void
}

export default function GardenLog({ garden, saved, inspect, nextRun, reset }: LogProps) {
  const { beds, rules } = garden
  const complete = rules.length === weeds.length
  const archive = weeds.filter(check => rules.includes(check.id))

  function entry(check: Weed, phase?: Plot['phase']) {
    const waiting = phase === 'seed'
    const sprite = phase === 'bloom' || waiting ? phase : check.id
    const label = waiting ? 'Regrowing' : rules.includes(check.id) ? 'Test rule' : 'Pull weed'
    return (
      <li key={check.id}>
        <button disabled={waiting} onClick={() => inspect(check)}>
          <img alt="" src={`/garden/${sprite}.png`} />
          {check.name}
          <span>{label} <Icon name="arrow" /></span>
        </button>
      </li>
    )
  }

  return <>
    <h2 id="garden-title">Garden log</h2>
    {complete ? <p>All {weeds.length} rules planted. The garden is in full bloom. Try any rule again to see what it catches.</p> : <>
      <p>Each weed is a mistake an AI agent can make. Fix it once and it can grow back. Plant a rule to catch it every time.</p>
      <ul className="entries" aria-label="In the garden" aria-live="polite">
        {beds.map(({ check, phase }) => entry(check, phase))}
      </ul>
      {hasNextRun(garden) && <button className="next-run" onClick={nextRun}>Next run <Icon name="arrow" /></button>}
    </>}
    <button className="next-run story-link" onClick={() => inspect(stories.find(s => !rules.includes(s.id)) ?? stories[0])}>
      <img src="/garden/yes.png" alt="" /> Play weed stories <Icon name="arrow" />
    </button>
    {archive.length > 0 && <details open={complete}>
      <summary>Planted rules ({archive.length}/{weeds.length})</summary>
      <ul className="entries">{archive.map(check => entry(check))}</ul>
    </details>}
    <p className="fine">Agent runs are simulated. {saved ? 'Rules stay in this browser.' : 'Storage is unavailable. Rules last until you reload.'}</p>
    <details>
      <summary>What grows the grass?</summary>
      <p className="fine">Blade height reflects public commits from {snapshot.from} to {snapshot.until} UTC. Left to right, {Object.entries(snapshot.commits).map(([repo, count]) => repo + ' (' + count + ')').join(', ')}. Growth is simulated between snapshots.</p>
    </details>
    <p className="fine">Garden metaphor by <a href="https://x.com/poteto/status/2090546476464451907">Lauren Tan (@poteto)</a>.</p>
    {rules.length > 0 && <button className="reset" onClick={reset}><Icon name="reset" /> Reset planted rules</button>}
  </>
}
