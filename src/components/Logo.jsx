export default function Logo({ size = 28 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: 'inherit' }}>
      <span style={{
        width: size, height: size, borderRadius: 8,
        background: 'linear-gradient(145deg,var(--mint),var(--navy))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0
      }}>
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
          <path d="M4 12L11 5M4 12L11 19M4 12H20" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      linkziy
    </span>
  )
}
