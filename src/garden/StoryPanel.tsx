import { useState } from 'react'
import Icon from '../Icons'
import { stories, type Story } from './stories'
import StoryStage from './StoryStage'
import type { GardenState } from './ecosystem'
import './stories.css'

type Props = {
  story: Story
  garden: GardenState
  inspect: (story: Story) => void
  plant: () => void
  fix: () => void
  retry: () => void
  close: () => void
  reward: string
  saved: boolean
}

export default function StoryPanel({ story, garden, inspect, plant, fix, retry, close, reward, saved }: Props) {
  const [views, setViews] = useState<Record<string, 'rule' | 'other' | 'replay'>>({})
  const view = views[story.id] ?? 'rule'
  const setView = (next: typeof view) => setViews({ ...views, [story.id]: next })
  const planted = garden.rules.includes(story.id)
  const bed = garden.beds[story.bed]
  const once = bed.check === story && bed.phase === 'seed'
  const scene = !planted ? (once ? 'once' : 'mistake') :
    view === 'replay' ? 'mistake' : view === 'rule' ? 'fixed' : 'other'
  const [lead, text] = {
    mistake: [story.tag, story.cost],
    once: ['Fixed once', story.once],
    fixed: ['Rule planted', story.rule],
    other: ['On the next run', story.proof],
  }[scene]
  const count = stories.filter(s => garden.rules.includes(s.id)).length

  return (
    <div className="story-panel">
      <StoryStage story={story} scene={scene} />
      <div className="story-body">
        <nav aria-label="Choose a weed story">
          <div className="picker">
            {stories.map(s => {
              const done = garden.rules.includes(s.id)
              return <button key={s.id} aria-pressed={story === s} title={s.name}
                aria-label={s.name + (done ? ', rule planted' : '')} onClick={() => inspect(s)}>
                <img src={'/garden/' + s.id + '.png'} alt="" />
                {done && <span aria-hidden="true">✓</span>}
              </button>
            })}
          </div>
          <span className="story-count"><img src="/garden/bloom.png" alt="" />{count}/{stories.length} planted</span>
        </nav>
        <div className="story-copy" role="status">
          <p><strong>{lead}.</strong> {text}</p>
          {planted && !saved && <p>Storage is unavailable. This rule lasts until you reload.</p>}
          {reward && scene === 'fixed' && <p>{reward}</p>}
        </div>
        <div className="story-actions">
          {!planted ? <>
            <button className="primary" onClick={plant}><img alt="" src="/garden/seed.png" />Plant rule</button>
            <button onClick={once ? retry : fix}>{once ? story.again : 'Fix once'}</button>
          </> : <>
            <button className="primary" onClick={() => setView(view === 'rule' ? 'other' : 'rule')}>
              {view === 'rule' ? story.try : 'See rule'}
            </button>
            <button onClick={() => setView(view === 'replay' ? 'other' : 'replay')}>
              {view === 'replay' ? story.try : 'Replay'}
            </button>
          </>}
          <button className="story-next" aria-label="Next weed" onClick={() => inspect(stories[(stories.indexOf(story) + 1) % stories.length])}>
            <span>Next weed</span><Icon name="arrow" />
          </button>
        </div>
        <div className="story-footer">
          <details key={story.id}>
            <summary>Behind the weed</summary>
            <p>{story.detail}</p>
            {'link' in story && <a href={story.link} target="_blank" rel="noopener noreferrer">{story.source} ↗</a>}
          </details>
          <button onClick={close}>Back to garden</button>
        </div>
      </div>
    </div>
  )
}
