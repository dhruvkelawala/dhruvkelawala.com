import type { Release } from '../content/site'
import DiffList from './DiffList'
import Prose from './Prose'

export default function ReleaseEntry({ release }: { release: Release }) {
  const { links } = release
  return (
    <article id={release.ver} className="scroll-mt-8 border-t border-line py-7">
      <p className="m-0 font-mono text-sm font-medium text-amber tnum">
        {release.ver} <span className="font-normal text-dim">· {release.date}</span>
      </p>
      <h3 className="mt-1.5 mb-3 font-display text-[26px] leading-tight font-semibold tracking-[-0.01em] text-paper">
        {release.title}
      </h3>
      <p className="m-0 mb-4 max-w-[66ch] font-serif text-mist">
        <Prose text={release.body} />
      </p>
      <DiffList lines={release.diffs} />
      {links && links.length > 0 && (
        <p className="m-0 mt-4 font-mono text-[13px] text-dim">
          on github:{' '}
          {links.map((l, i) => (
            <span key={l.href}>
              <a
                href={l.href}
                className="underline decoration-line underline-offset-2 transition-colors hover:text-amber hover:decoration-amber"
              >
                {l.label}
              </a>
              {i < links.length - 1 && ' · '}
            </span>
          ))}
        </p>
      )}
    </article>
  )
}
