import { rail } from '../content/site'

export default function Rail() {
  return (
    <aside className="font-mono text-[12.5px] leading-[2] text-dim tnum lg:sticky lg:top-14 lg:self-start">
      <p className="m-0 font-medium text-paper">{rail.name}</p>
      {rail.role}
      <br />
      {rail.focus}
      <div className="h-7 max-lg:h-4" />
      {rail.location}
      <br />
      <a
        href={`mailto:${rail.email}`}
        className="text-paper underline decoration-line underline-offset-2 transition-colors hover:text-amber hover:decoration-amber"
      >
        {rail.email}
      </a>
      <div className="h-7 max-lg:h-4" />
      {rail.links.map((l) => (
        <span key={l.href} className="block">
          <a
            href={l.href}
            className="text-paper underline decoration-line underline-offset-2 transition-colors hover:text-amber hover:decoration-amber"
          >
            {l.label}
          </a>
        </span>
      ))}
      <div className="h-7 max-lg:h-4" />
      <a href="#v2.2.0" className="transition-colors hover:text-amber">
        {rail.current}
      </a>
    </aside>
  )
}
