import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { timeAgo } from '../lib/format'

function Row({ label, value, state }) {
  const dot =
    state === 'ok'
      ? 'bg-white'
      : state === 'warn'
        ? 'bg-white/50'
        : state === 'fail'
          ? 'border border-white/60 bg-transparent'
          : 'bg-white/20'
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/5 px-4 py-2.5 last:border-b-0">
      <div className="flex items-center gap-2.5">
        <span className={'h-1.5 w-1.5 rounded-full ' + dot} />
        <span className="text-[12px] text-white/60">{label}</span>
      </div>
      <span className="font-mono text-[11px] text-white/80">{value}</span>
    </div>
  )
}

export default function SystemStatus({ realtime, activityCount, assetCount, lastEventAt }) {
  const [rest, setRest] = useState({ state: 'idle', ms: null })
  const [repo, setRepo] = useState({ state: 'idle', sha: '', when: '' })

  useEffect(() => {
    let alive = true
    async function checkRest() {
      const t0 = performance.now()
      const { error } = await supabase.from('agent_activity_logs').select('id', { count: 'exact', head: true })
      const ms = Math.round(performance.now() - t0)
      if (!alive) return
      setRest({ state: error ? 'fail' : 'ok', ms })
    }
    async function checkRepo() {
      try {
        const res = await fetch('https://api.github.com/repos/ahmedissamramadan/Artelligence-OS/commits?per_page=1')
        if (!res.ok) throw new Error('HTTP ' + res.status)
        const json = await res.json()
        const c = Array.isArray(json) ? json[0] : null
        if (!alive) return
        setRepo({ state: 'ok', sha: c ? c.sha.slice(0, 7) : '', when: c ? c.commit.committer.date : '' })
      } catch (e) {
        if (alive) setRepo({ state: 'fail', sha: '', when: '' })
      }
    }
    checkRest()
    checkRepo()
    const id = setInterval(() => {
      checkRest()
      checkRepo()
    }, 30000)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])

  const live = realtime === 'SUBSCRIBED'

  return (
    <div>
      <Row
        label="Supabase REST"
        value={rest.state === 'idle' ? 'checking…' : rest.state === 'ok' ? rest.ms + ' ms' : 'failing'}
        state={rest.state === 'ok' ? 'ok' : rest.state === 'fail' ? 'fail' : 'warn'}
      />
      <Row label="Realtime channel" value={live ? 'live' : String(realtime || '').toLowerCase()} state={live ? 'ok' : 'warn'} />
      <Row label="agent_activity_logs" value={activityCount == null ? '—' : activityCount + ' rows'} state="ok" />
      <Row label="mohamed_venture_assets" value={assetCount == null ? '—' : assetCount + ' rows'} state="ok" />
      <Row
        label="Repo main"
        value={repo.state === 'ok' ? repo.sha + ' · ' + timeAgo(repo.when) : repo.state === 'fail' ? 'unreachable' : 'checking…'}
        state={repo.state === 'ok' ? 'ok' : repo.state === 'fail' ? 'fail' : 'warn'}
      />
      <Row label="Last realtime event" value={lastEventAt ? timeAgo(lastEventAt) : '—'} state={lastEventAt ? 'ok' : 'idle'} />
    </div>
  )
}
