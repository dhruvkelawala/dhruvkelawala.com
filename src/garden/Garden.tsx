import { useEffect, useRef, useState } from 'react'
import Icon from '../Icons'
import { beds, introduction } from '../content/site'
import { chime } from './audio'
import StoryPanel from './StoryPanel'
import { advance, hasNextRun, readRules, retry, startGarden, storageKey, tend, visitors, weeds, type GardenState, type Weed } from './ecosystem'
import GardenLog from './GardenLog'
import Scene from './Scene'

type Panel = Weed | 'log' | null

export default function Garden({ reduced }: { reduced: boolean }) {
  const [still, setStill] = useState(reduced)
  const [sound, setSound] = useState(false)
  const [pet, setPet] = useState(false)
  const [garden, setGarden] = useState(() => startGarden(readRules()))
  const [panel, setPanel] = useState<Panel>(null)
  const [pulling, setPulling] = useState<Weed | null>(null)
  const [round, setRound] = useState(0)
  const [reward, setReward] = useState('')
  const [saved, setSaved] = useState(true)
  const area = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const { rules, notice } = garden
  const item = panel === 'log' ? null : panel
  const story = item && 'agent' in item ? item : null
  const check = item && 'examples' in item ? item : null
  const planted = check && rules.includes(check.id)
  const result = check?.examples[round % check.examples.length]
  const firstWeed = rules.length ? -1 : garden.beds.findIndex(plot => plot.phase === 'weed' || plot.phase === 'sprout')
  const complete = rules.length === weeds.length

  useEffect(() => {
    const section = area.current
    if (!section || still || panel || pulling || complete) return
    const clock = window.setInterval(() => {
      if (document.hidden || section.getBoundingClientRect().bottom <= 0) return
      // Keep the target steady while someone is reaching for it.
      const held = Array.from(section.querySelectorAll('.plot')).flatMap((button, bed) =>
        button.matches(':hover, :focus-visible') ? [bed] : [])
      setGarden(previous => advance(previous, false, held))
    }, 1000)
    return () => clearInterval(clock)
  }, [still, panel, pulling, complete])

  useEffect(() => {
    if (!pulling) return
    const timer = window.setTimeout(() => {
      setPanel(pulling)
      setPulling(null)
    }, 340)
    return () => clearTimeout(timer)
  }, [pulling])

  useEffect(() => {
    const sheet = dialog.current
    if (!sheet) return
    if (panel) {
      if (!sheet.open) sheet.showModal()
      sheet.scrollTop = 0
      if (!sheet.contains(document.activeElement)) sheet.querySelector('button')?.focus({ preventScroll: true })
    } else sheet.close()
  }, [panel])

  useEffect(() => {
    if (reward) dialog.current?.querySelector<HTMLButtonElement>('.primary')?.focus()
  }, [reward])

  useEffect(() => {
    if (!notice || panel) return
    const timeout = setTimeout(() => setGarden(previous => ({ ...previous, notice: '' })), 4000)
    return () => clearTimeout(timeout)
  }, [notice, panel])

  function play(notes: number[]) {
    if (sound) chime(notes)
  }

  function inspect(item: Weed) {
    const protectedPlant = rules.includes(item.id)
    play(protectedPlant ? [440, 660] : [330, 540, 220])
    setRound(1)
    setReward('')
    setGarden(previous => ({ ...previous, notice: '' }))
    if (!still && !protectedPlant && !panel) setPulling(item)
    else setPanel(item)
  }

  function fixOnce(item: Weed) {
    play([330, 262])
    setGarden({
      ...tend(garden, item, false),
      notice: still ? 'Fixed once. Choose Next run to try it again.' : 'Fixed once. The agent will try again in 6 seconds.',
    })
    if ('examples' in item) setPanel(null)
  }

  function save(next: GardenState) {
    setGarden(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next.rules))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  function plant(item: Weed) {
    play([392, 494, 587, 784])
    const next = tend(garden, item, true)
    save(next)
    const visitor = visitors.find(v => v.at === next.rules.length)
    setReward(visitor?.arrival ?? (story ? '' : "This weed won't grow back."))
  }

  function nextRun() {
    play([392, 523])
    setGarden(previous => advance({ ...previous, notice: '' }, true))
  }

  return (
    <section id="garden" ref={area} className={still ? 'garden still' : 'garden'} aria-label="Interactive garden">
      <Scene still={still} progress={rules.length} />
      <div className="intro">
        <h1>AI Gardener</h1>
        <p>{introduction}</p>
      </div>
      <button className="cat" aria-label="Pet the cat" onClick={() => {
        setPet(!pet)
        play([523, 659, 523])
      }}>
        <img src="/garden/cat.png" alt="" />
        {pet && <img className="heart" src="/garden/heart.png" alt="" />}
      </button>
      {garden.beds.map(({ check: item, phase }, i) => {
        const bloom = phase === 'bloom'
        const waiting = phase === 'seed'
        const sprite = bloom || waiting ? phase : item.id
        const pullingHere = pulling === item
        return (
          <button key={i} className={`plot plot-${i} ${phase}${pullingHere ? ' pulling' : ''}`}
            aria-label={bloom ? 'Test rule for ' + item.name : waiting ? item.name + ' is regrowing' : 'Pull ' + item.name}
            aria-disabled={waiting} onClick={() => { if (!waiting && !pulling) inspect(item) }}>
            <img src={`/garden/${sprite}.png`} alt="" key={sprite} data-species={sprite} />
            {pullingHere && <span aria-hidden="true" className="soil" />}
            {!waiting && !pullingHere && <span className={'hint' + (firstWeed === i && !notice && !panel ? ' suggested' : '')}>
              {i === firstWeed ? 'Pull a weed' : bloom ? 'Test rule' : item.name}
            </span>}
          </button>
        )
      })}
      <div className="garden-bar">
        <button className="log-trigger" disabled={!!pulling} onClick={() => setPanel('log')} aria-label={`Garden log, ${rules.length} of ${weeds.length} rules planted`}>
          <Icon name="book" /> <span>Rules</span> {rules.length}/{weeds.length}
        </button>
        {still && hasNextRun(garden) && <button className="manual-run" disabled={!!pulling} onClick={nextRun}>Next run <Icon name="arrow" /></button>}
        <a href="#work" className="to-work">Explore my work <Icon name="down" /></a>
        <div className="toggles">
          <button aria-label={still ? 'Play animation' : 'Pause animation'} title={still ? 'Play animation' : 'Pause animation'} onClick={() => setStill(!still)}>
            <Icon name={still ? 'play' : 'pause'} />
          </button>
          <button aria-label={sound ? 'Mute sound' : 'Enable sound'} title={sound ? 'Mute sound' : 'Enable sound'} onClick={() => {
            if (!sound) chime([392, 494, 587])
            setSound(!sound)
          }}>
            <Icon name={sound ? 'sound' : 'mute'} />
          </button>
        </div>
      </div>
      <div className="notice" role="status">{notice}</div>
      <dialog ref={dialog} className={story ? 'story-dialog' : undefined} aria-labelledby="garden-title" onCancel={() => setPanel(null)}
        onClick={e => { if (e.target === e.currentTarget) setPanel(null) }}>
        <div className={story ? 'story-sheet' : 'sheet'}>
          <button aria-label="Close" className="close" onClick={() => setPanel(null)}><Icon name="close" /></button>
          {story ? <StoryPanel story={story} garden={garden} inspect={inspect}
            plant={() => plant(story)} fix={() => fixOnce(story)} close={() => setPanel(null)}
            retry={() => { play([392, 523]); setGarden(previous => retry(previous, story)) }}
            reward={reward} saved={saved} /> : panel === 'log' ? <GardenLog garden={garden} inspect={inspect} saved={saved}
            nextRun={nextRun} reset={() => save(startGarden([]))} /> : check && <>
            <h2 id="garden-title"><img src={`/garden/${planted ? 'bloom' : check.id}.png`} alt="" />{check.name}</h2>
            {!planted && <p className="quip">“{check.quip}”</p>}
            <p>{planted ? check.context : check.why}</p>
            <div className="diff">
              <code>− {check.remove}</code>
              <code>+ {check.add}</code>
            </div>
            <p>{check.lesson}</p>
            {planted && result ? <>
              <p className="verdict" role="status"><Icon name="check" /> {result.label} · {result.valid ? 'Allowed' : 'Blocked'}</p>
              <p className="fine">{complete ? 'All ' + weeds.length + ' rules planted. Your garden is in full bloom.' :
                reward ? 'Rule planted. ' + reward : 'Run the check again to try a different action.'} {!saved && 'This change lasts until you reload.'}</p>
              <div className="actions">
                <button className="primary" onClick={() => setPanel(null)}>Back to garden</button>
                <button onClick={() => { setRound(round + 1); play([440, 660]) }}>Run again <Icon name="reset" /></button>
              </div>
            </> : <>
              <div className="actions">
                <button className="primary" onClick={() => plant(check)}><img alt="" src="/garden/seed.png" />Plant rule</button>
                <button onClick={() => fixOnce(check)}>Fix once</button>
              </div>
              <p className="fine">A one-time fix lasts until the agent tries again.</p>
            </>}
            <div className="related">Demo · <a href={'#' + beds[check.bed].id} onClick={() => setPanel(null)}>See {beds[check.bed].title.toLowerCase()} <Icon name="arrow" /></a></div>
          </>}
        </div>
      </dialog>
    </section>
  )
}
