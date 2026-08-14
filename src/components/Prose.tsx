// Renders the tiny markup used in content strings: **bold** and [text](url).
// Nothing else — content stays plain data, styling stays here.

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

export default function Prose({
  text,
  accent = false,
}: {
  text: string
  accent?: boolean
}) {
  const parts = text.split(TOKEN).filter(Boolean)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**')) {
          return (
            <b
              key={i}
              className={`font-semibold ${accent ? 'text-amber' : 'text-paper'}`}
            >
              {part.slice(2, -2)}
            </b>
          )
        }
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (m) {
          return (
            <a
              key={i}
              href={m[2]}
              className="text-paper underline decoration-line underline-offset-[3px] transition-colors hover:text-amber hover:decoration-amber"
            >
              {m[1]}
            </a>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
