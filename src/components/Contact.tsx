import { contact, rail } from '../content/site'

export default function Contact() {
  return (
    <section className="mt-16 border-t border-line pt-7">
      <p className="m-0 font-mono text-sm text-mist tnum">
        <span className="text-amber">$</span> {contact.prompt}{' '}
        <a
          href={`mailto:${rail.email}`}
          className="text-paper underline decoration-line underline-offset-[3px] transition-colors hover:text-amber hover:decoration-amber"
        >
          {rail.email}
        </a>
      </p>
      <p className="mt-3 mb-0 max-w-[52ch] font-serif text-dim">{contact.line}</p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]">
        {rail.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-dim underline decoration-line underline-offset-2 transition-colors hover:text-amber hover:decoration-amber"
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  )
}
