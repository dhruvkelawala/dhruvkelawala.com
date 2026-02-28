interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  // Split title by newlines and render with proper breaks
  const titleLines = title.split('\n')
  
  return (
    <>
      <p className="font-mono text-accent text-[11px] tracking-[4px] uppercase mb-4">
        // {label}
      </p>
      <h2 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-2px] mb-4 leading-none">
        {titleLines.map((line, i) => (
          <span key={i}>
            {line}
            {i < titleLines.length - 1 && <br />}
          </span>
        ))}
      </h2>
      {description && (
        <p className="text-base text-dim mb-14 max-w-[480px] leading-[1.7]">
          {description}
        </p>
      )}
    </>
  )
}
