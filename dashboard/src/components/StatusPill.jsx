export default function StatusPill({ status }) {
  const s = String(status || '').toLowerCase()
  const done = s === 'completed' || s === 'published'
  const blocked = s === 'blocked' || s === 'failed'
  const cls = done
    ? 'bg-white text-obsidian border border-white'
    : blocked
      ? 'border border-dashed border-white/45 text-white/65'
      : 'border border-white/35 text-white/85'
  return (
    <span
      className={
        'inline-block whitespace-nowrap px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.14em] ' +
        cls
      }
    >
      {status || '—'}
    </span>
  )
}
