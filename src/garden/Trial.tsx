/** @jsxRuntime automatic */
import { useState } from 'react'
import { plots } from './checks'
import Icon from '../Icons'

export default function Trial({ index }: { index: number }) {
  const [current, setCurrent] = useState(0)
  const [choice, setChoice] = useState(0)
  const options = plots[index]
  const check = options[current]
  const example = check.examples[choice]
  return (
    <details className="trial">
      <summary>Try a check <Icon name="down" /></summary>
      <div className="trial-nav">
        <strong>{check.name}</strong>
        <button onClick={() => {
          setCurrent((current + 1) % options.length)
          setChoice(0)
        }}>Next check <Icon name="arrow" /></button>
      </div>
      <p>{check.context}</p>
      <label>
        <span>Example agent action</span>
        <select value={choice} onChange={e => setChoice(Number(e.target.value))}>
          {check.examples.map(({ label }, id) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <div role="status">
        <span>Without a rule <strong>Allowed</strong></span>
        <span>With a rule <strong>{example.valid ? 'Allowed' : 'Blocked'}</strong></span>
      </div>
    </details>
  )
}
