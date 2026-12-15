import { useEffect, useRef } from 'react'
import { animate } from './render'
import { visitors } from './ecosystem'

// Stagger the rewards across the foreground, leaving the three plots clear.
const flowers = ['daisies', 'poppies', 'asters', 'buttercups']
const patches = [
  [39, 84], [64, 81], [17, 78], [84, 88],
  [50, 80], [24, 89], [91, 77], [8, 87],
  [62, 88], [35, 72], [85, 71], [45, 88],
  [9, 75], [94, 82], [33, 88], [53, 87],
  [66, 73], [19, 86], [76, 89],
]

function Meadow({ progress }: { progress: number }) {
  return <>
    {patches.slice(0, progress).map(([left, top], index) => (
      <img className="patch" key={index} style={{ left: left + '%', top: top + '%' }}
        src={`/garden/${flowers[index % flowers.length]}.png`} alt="" />
    ))}
    {visitors.filter(v => v.at <= progress).map(({ at, sprite, butterfly, style }) => (
      butterfly
        ? <div key={at} className={`butterfly ${style}`}><img src={`/garden/${sprite}.png`} alt="" /></div>
        : <img key={at} className={sprite} src={`/garden/${sprite}.png`} alt="" />
    ))}
  </>
}

export default function Scene({ still, progress }: { still: boolean, progress: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const photo = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!still && canvas.current && photo.current) {
      return animate(canvas.current, photo.current, canvas.current.closest('section')!)
    }
  }, [still])

  return (
    <div className="scenery" aria-hidden="true">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet="/garden/plot.png" />
        <source media="(max-aspect-ratio: 7/5)" srcSet="/garden/hill.png" />
        <img ref={photo} src="/garden/meadow.png" fetchPriority="high" alt="" />
      </picture>
      <canvas ref={canvas} hidden />
      <div className="birds"><i /><i /><i /></div>
      <Meadow progress={progress} />
      <div className="gardener">
        <img src="/garden/human.png" alt="" />
        <img className="can" src="/garden/can.png" alt="" />
        <b /><b /><b />
      </div>
      <img className="bee" src="/garden/bee.png" alt="" />
    </div>
  )
}
