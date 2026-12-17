import StatusPill from './StatusPill'
import { clock, detailNote, initials, timeAgo } from '../lib/format'

export default function AgentFeed({ rows, onStatus, busyId }) {
  if (!rows.length) {
    return (
      <div className="px-4 py-10 text-center">
        <p className="text-[13px] text-white/50">No activity logged yet.</p>
        <p className="mt-1 text-[11.5px] text-white/25">
          Use the form below to log the first entry. New rows appear here instantly over Realtime.
        </p>
      </div>
    )
  }

  return (
    <ul className="max-h-[420px] flex-1 overflow-y-auto scroll-thin">
      {rows.map((row) => {
        const note = detailNote(row.details)
        const busy = busyId === row.id
        return (
          <li key={row.id} className="row-in flex gap-3 border-b border-white/5 px-4 py-3 last:border-b-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 font-mono text-[12px] text-white/80">
              {initials(row.agent_name)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] text-white/90">{row.agent_name}</span>
                <span className="font-mono text-[11px] text-white/40">{row.action_type}</span>
                <StatusPill status={row.status} />
              </div>
              {note ? <p className="mt-1 break-words text-[12.5px] leading-relaxed text-white/60">{note}</p> : null}
              <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[10.5px] text-white/30">
                <span>{clock(row.created_at)}</span>
                <span>{timeAgo(row.created_at)}</span>
                {row.repo_ref ? <span className="truncate">{row.repo_ref}</span> : null}
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              {row.status !== 'completed' ? (
                <button className="btn" disabled={busy} onClick={() => onStatus(row, 'completed')}>
                  {busy ? '…' : 'Complete'}
                </button>
              ) : null}
              {row.status !== 'blocked' ? (
                <button className="btn" disabled={busy} onClick={() => onStatus(row, 'blocked')}>
                  {busy ? '…' : 'Block'}
                </button>
              ) : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
