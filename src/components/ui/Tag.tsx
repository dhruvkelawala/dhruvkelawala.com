interface TagProps {
  children: string
  accent?: string
}

export default function Tag({ children, accent = 'var(--color-accent)' }: TagProps) {
  return (
    <span
      className="font-mono text-[10px] px-2.5 py-1 tracking-[1px] uppercase"
      style={{
        border: `1px solid ${accent}33`,
        color: accent,
      }}
    >
      {children}
    </span>
  )
}
