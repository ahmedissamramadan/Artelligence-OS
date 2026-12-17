import StatusPill from './StatusPill'
import { CATEGORY_LABEL, detailNote, timeAgo } from '../lib/format'

export default function VentureCenter({ assets, onStatus, busyId }) {
  if (!assets.length) {
    return (
      <div className="px-4 py-10 text-center">
        <p className="text-[13px] text-white/50">Nothing in the venture center yet.</p>
        <p className="mt-1 text-[11.5px] text-white/25">
          Track prompts, art assets and monetization milestones below.
        </p>
      </div>
    )
  }

  return (
    <ul className="max-h-[420px] overflow-y-auto scroll-thin">
      {assets.map((asset) => {
        const note = detailNote(asset.metadata)
        const busy = busyId === asset.id
        return (
          <li key={asset.id} className="row-in border-b border-white/5 px-4 py-3 last:border-b-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-[13px] text-white/90">{asset.title}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/40">
                    {CATEGORY_LABEL[asset.category] || asset.category}
                  </span>
                  <StatusPill status={asset.status} />
                  <span className="font-mono text-[10.5px] text-white/25">{timeAgo(asset.created_at)}</span>
                </div>
              </div>
            </div>
            {note ? <p className="mt-1.5 break-words text-[12px] text-white/55">{note}</p> : null}
            {asset.asset_url ? (
              <a
                href={asset.asset_url}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 block truncate text-[11.5px] text-white/45 underline decoration-white/20 hover:text-white"
              >
                {asset.asset_url}
              </a>
            ) : null}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['draft', 'in_progress', 'published']
                .filter((s) => s !== asset.status)
                .map((s) => (
                  <button key={s} className="btn" disabled={busy} onClick={() => onStatus(asset, s)}>
                    {busy ? '…' : 'Set ' + s.replace('_', ' ')}
                  </button>
                ))}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
