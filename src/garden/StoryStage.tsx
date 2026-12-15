import type { ReactNode } from 'react'
import type { Story } from './stories'

type Scene = 'mistake' | 'once' | 'fixed' | 'other'
type StoryProps = { story: Story, scene: Scene }

// Sprite positions use the bottom centre as the anchor. Widths are in artwork pixels.
function sprite(name: string, x: number, y: number, width: number, classes = '', delay = 0, children?: ReactNode) {
  return (
    <div className={'prop ' + classes} style={{
      left: x + '%', top: y + '%', width: 'calc(var(--pixel) * ' + width + ')', animationDelay: delay ? delay + 's' : undefined,
    }}>
      <img alt="" src={'/garden/' + name + '.png'} />
      {children}
    </div>
  )
}

function label(words: ReactNode, x: number, y: number, classes = '', delay = 0) {
  return <span className={'placard ' + classes} style={{ left: x + '%', top: y + '%', animationDelay: delay + 's' }}>{words}</span>
}

function watering(x: number, flip = false) {
  return sprite('human', x, 79, 34, flip ? 'shadow flip' : 'shadow', 0, <>
    <img className="watering-can" alt="" src="/garden/can.png" />
    <img className="rain" alt="" src="/garden/pour.png" />
  </>)
}

function Action({ story, scene }: StoryProps) {
  const bad = scene === 'mistake'
  const other = scene === 'other'
  switch (story.id) {
    case 'yes':
      return bad || other ? <>
        {sprite('carrots', 52, 86, 98, 'before')}
        {sprite('fence', 52, 89, 106, 'before fall')}
        {sprite('empty', 52, 86, 98, 'eaten')}
        {sprite('rabbit', 50, 80, 32, 'shadow hop')}
        {sprite('snack', 56, 81, 17, 'snack', 1.5)}
        {other && sprite('love', 54, 63, 12, 'grow', 1.6)}
      </> : <>
        {sprite('carrots', 52, 86, 98, 'grow')}
        {sprite('fence', 52, 89, 106, 'grow', .14)}
        {sprite('rabbit', 27, 91, 26, 'shadow nod')}
      </>
    case 'phase':
      return Array.from({ length: 12 }, (_, i) => {
        const plant = bad && i > 0 ? 'todo' : other && i > 8 ? 'hole' : 'bloom'
        return <div key={i}>{sprite(plant, 31.5 + 7.8 * (i % 6), i < 6 ? 75 : 88, plant === 'todo' ? 19 : 17, 'grow shadow', i * .063)}</div>
      })
    case 'review':
      return <>
        {!bad && sprite('cane', 50, 85, 13, 'grow')}
        {sprite('tomato', 53, 86, 36, 'shadow')}
        {bad && [0, 1, 2, 3].map(i => <div key={i}>
          {sprite('lattice', 49 + 3 * i, 82 + i * 1.9, 76, 'grow', i * .34 + .54)}
        </div>)}
        {other && sprite('cane', 65, 88, 8, 'broken')}
      </>
    case 'grape':
      return <>
        {sprite('dry', 52, 87, 76)}
        {sprite('droop', 48, 83, 29, 'shadow')}
        {other && sprite('sensor', 59, 84, 21, 'grow')}
        {other ? label('8% moisture', 52, 60, 'grow') : <>
          {label(<><b>Probably</b><b> → {bad ? 'Damp' : 'Probably'}</b>{bad && <b> → Verified</b>}</>, 52, 65, 'grow', .08)}
          {label('0 readings', 53, 91, 'note grow', bad ? 1.64 : .75)}
        </>}
      </>
    case 'fork':
      return <>
        {bad ? <>
          {sprite('puddle0', 56, 89, 123, 'grow')}
          {sprite('puddle1', 56, 89, 123, 'glint')}
          {sprite('rose', 56, 85, 13, 'nod')}
        </> : <>
          {sprite('rose', other ? 48 : 56, 84, 18, 'shadow grow')}
          {other && sprite('rose', 65, 84, 18, 'shadow grow', .2)}
        </>}
        {(bad || other) && watering(other ? 33 : 41)}
        {watering(other ? 80 : 71, true)}
        {(bad || other) && label('#63', other ? 33 : 41, 89)}
        {label(other ? '#64' : '#63', other ? 80 : 71, 89)}
      </>
    case 'forget':
      return <>
        {sprite('daisies', 37, 85, 44, 'grow', .1)}
        {sprite('poppies', 69, 83, 40, 'grow', .22)}
        {sprite('daisies', 79, 90, 37, 'grow', .34)}
        {sprite(bad || other ? 'gardener' : 'human', 53, 84, 39, 'grow shadow')}
        {sprite('cat', 33, 91, 32)}
      </>
    case 'ivy': {
      const arc = bad ? 'M30 81 Q50 48 67 81' : 'M30 81 Q38 67 45 81'
      return <>
        {sprite('tap', 30, 87, 17)}
        {sprite(bad ? 'droop' : 'seed', 45, 84, 27, 'shadow')}
        {sprite('cat', 68, 85, 37, 'shadow')}
        {label('Water the ' + (other ? 'shed' : 'cat'), 44, 62, 'note')}
        <svg className="spray" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeDasharray="1.6 1.6">
          <path d={arc} stroke="#0064a7" strokeWidth="2" />
          <path d={arc} stroke="#9affff" strokeWidth="1.1" />
        </svg>
        {sprite('splash', bad ? 67 : 45, 82, 26, 'splash')}
        {!bad && sprite('love', 66, 74, 11, 'grow', .28)}
      </>
    }
  }
}

export default function StoryStage({ story, scene }: StoryProps) {
  const safe = scene === 'fixed' || scene === 'other'
  const reply = { mistake: story.agent, once: story.repaired, fixed: story.fixed, other: story.otherReply }
  return (
    <div className="story-stage" aria-live="polite" aria-atomic="true">
      <h2 id="garden-title">{story.name}</h2>
      <p className="request">“{scene === 'other' ? story.other : story.request}”</p>
      <div aria-hidden="true" key={story.id + scene}>
        {sprite('daisies', 6, 93, 29)}
        {sprite('poppies', 93, 89, 36)}
        {sprite('bee', 72, 38, 10, 'nod')}
        {story.id !== 'forget' && story.id !== 'fork' && sprite('human', 85, 78, 34, 'shadow flip')}
        {sprite(story.id, 17, 79, 36, 'shadow nod')}
        {safe && sprite('mark', 23, 83, 15, 'grow', .1)}
        <Action story={story} scene={scene} />
      </div>
      <p className="bubble" data-safe={safe}>{reply[scene]}</p>
    </div>
  )
}
