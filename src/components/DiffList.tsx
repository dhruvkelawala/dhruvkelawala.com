import type { DiffLine } from '../content/site'
import { useInViewOnce } from '../hooks/useInViewOnce'

export default function DiffList({ lines }: { lines: DiffLine[] }) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`font-mono text-[13px] leading-[1.9] tnum ${inView ? 'diff-applied' : ''}`}
    >
      {lines.map((line, i) => (
        <span
          key={line.text}
          className={`diff-line ${line.kind === 'add' ? 'text-add' : 'text-del'}`}
          style={{ '--i': i } as React.CSSProperties}
        >
          {line.text}
          {'\n'}
        </span>
      ))}
    </div>
  )
}
