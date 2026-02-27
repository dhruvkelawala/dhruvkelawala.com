export default function Footer() {
  return (
    <footer style={{
      padding: '32px 40px',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 12,
    }}>
      <span className="font-mono" style={{ fontSize: 11, color: 'var(--dim)', letterSpacing: 1 }}>
        © 2026 Dhruv Kelawala
      </span>
      <span className="font-mono" style={{ fontSize: 11, color: 'var(--dim-2)', letterSpacing: 1 }}>
        built in london · designed by{' '}
        <span style={{ color: 'var(--accent)' }}>athena 🦉</span>
        {' '}· powered by mass caffeine
      </span>
    </footer>
  )
}
