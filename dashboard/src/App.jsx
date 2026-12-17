import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase, SUPABASE_URL } from './lib/supabase'
import Card from './components/Card'
import AgentFeed from './components/AgentFeed'
import ActivityForm from './components/ActivityForm'
import VentureCenter from './components/VentureCenter'
import AssetForm from './components/AssetForm'
import SystemStatus from './components/SystemStatus'
import { timeAgo } from './lib/format'

const MAX_ROWS = 80

function mergeRow(list, row) {
  const i = list.findIndex((r) => r.id === row.id)
  if (i === -1) return [row, ...list].slice(0, MAX_ROWS)
  const next = list.slice()
  next[i] = { ...next[i], ...row }
  return next
}

function Stat({ label, value }) {
  return (
    <div className="border-l border-white/10 px-4 py-1 first:border-l-0 first:pl-0">
      <p className="label">{label}</p>
      <p className="mt-1 font-mono text-[18px] leading-none text-white/90">{value}</p>
    </div>
  )
}

export default function App() {
  const [activities, setActivities] = useState([])
  const [assets, setAssets] = useState([])
  const [activityCount, setActivityCount] = useState(null)
  const [assetCount, setAssetCount] = useState(null)
  const [realtime, setRealtime] = useState('connecting')
  const [lastEventAt, setLastEventAt] = useState(null)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const refresh = useCallback(async () => {
    const a = await supabase
      .from('agent_activity_logs')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(MAX_ROWS)
    const b = await supabase
      .from('mohamed_venture_assets')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(MAX_ROWS)
    if (a.error || b.error) {
      setError((a.error || b.error).message)
      return
    }
    setActivities(a.data || [])
    setAssets(b.data || [])
    setActivityCount(a.count)
    setAssetCount(b.count)
    const newest = (a.data && a.data[0] && a.data[0].created_at) || null
    if (newest) setLastEventAt((prev) => prev || newest)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    const channel = supabase
      .channel('mission-control')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'agent_activity_logs' }, (payload) => {
        if (payload.new && payload.new.id) setActivities((prev) => mergeRow(prev, payload.new))
        if (payload.eventType === 'INSERT') setActivityCount((c) => (c == null ? c : c + 1))
        setLastEventAt(new Date().toISOString())
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'mohamed_venture_assets' }, (payload) => {
        if (payload.new && payload.new.id) setAssets((prev) => mergeRow(prev, payload.new))
        if (payload.eventType === 'INSERT') setAssetCount((c) => (c == null ? c : c + 1))
        setLastEventAt(new Date().toISOString())
      })
      .subscribe((status) => setRealtime(status))
    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  async function logActivity(values) {
    const { data, error: err } = await supabase.from('agent_activity_logs').insert(values).select().single()
    if (err) {
      setError(err.message)
      throw new Error(err.message)
    }
    setError('')
    setActivities((prev) => mergeRow(prev, data))
    setLastEventAt(new Date().toISOString())
    return data
  }

  async function addAsset(values) {
    const { data, error: err } = await supabase.from('mohamed_venture_assets').insert(values).select().single()
    if (err) {
      setError(err.message)
      throw new Error(err.message)
    }
    setError('')
    setAssets((prev) => mergeRow(prev, data))
    setLastEventAt(new Date().toISOString())
    return data
  }

  async function setActivityStatus(row, status) {
    setBusyId(row.id)
    try {
      const { data, error: err } = await supabase
        .from('agent_activity_logs')
        .update({ status })
        .eq('id', row.id)
        .select()
        .single()
      if (err) throw new Error(err.message)
      setError('')
      setActivities((prev) => mergeRow(prev, data))
      setLastEventAt(new Date().toISOString())
    } catch (e) {
      setError(e.message || String(e))
    } finally {
      setBusyId(null)
    }
  }

  async function setAssetStatus(row, status) {
    setBusyId(row.id)
    try {
      const { data, error: err } = await supabase
        .from('mohamed_venture_assets')
        .update({ status })
        .eq('id', row.id)
        .select()
        .single()
      if (err) throw new Error(err.message)
      setError('')
      setAssets((prev) => mergeRow(prev, data))
      setLastEventAt(new Date().toISOString())
    } catch (e) {
      setError(e.message || String(e))
    } finally {
      setBusyId(null)
    }
  }

  const stats = useMemo(() => {
    const inProgress = activities.filter((r) => r.status === 'in_progress').length
    const blocked = activities.filter((r) => r.status === 'blocked').length
    const agents = new Set(activities.map((r) => r.agent_name)).size
    return { inProgress, blocked, agents }
  }, [activities])

  const live = realtime === 'SUBSCRIBED'

  return (
    <div className="min-h-full pb-10">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-obsidian/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-white/20">
              <span className="font-mono text-[15px] text-white">A</span>
            </div>
            <div>
              <p className="text-[13px] tracking-[0.28em] text-white/90">ARTELLIGENCE</p>
              <p className="label mt-0.5">Mission Control</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={'h-1.5 w-1.5 rounded-full ' + (live ? 'bg-white live-dot' : 'bg-white/30')} />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50">
              {live ? 'Realtime live' : String(realtime).toLowerCase()}
            </span>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-0 px-5 pb-3">
          <Stat label="Agents" value={stats.agents} />
          <Stat label="In progress" value={stats.inProgress} />
          <Stat label="Blocked" value={stats.blocked} />
          <Stat label="Assets" value={assetCount == null ? '—' : assetCount} />
          <Stat label="Log rows" value={activityCount == null ? '—' : activityCount} />
        </div>
      </header>

      {error ? (
        <div className="mx-auto mt-3 max-w-[1400px] px-5">
          <div className="border border-white/40 bg-white/[0.06] px-4 py-2 font-mono text-[11.5px] text-white/85">
            Write failed · {error}
          </div>
        </div>
      ) : null}

      <main className="mx-auto mt-4 max-w-[1400px] px-5">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <Card
              className="flex h-full flex-col"
              bodyClass="flex flex-1 flex-col"
              title="Live agent feed"
              subtitle="public.agent_activity_logs · Realtime insert and update"
              right={<span className="font-mono text-[10.5px] text-white/35">{activities.length} shown</span>}
            >
              <AgentFeed rows={activities} onStatus={setActivityStatus} busyId={busyId} />
              <ActivityForm onSubmit={logActivity} />
            </Card>
          </div>
          <div className="space-y-4 xl:col-span-5">
            <Card
              title="Mohamed's venture center"
              subtitle="public.mohamed_venture_assets · prompts, art, monetization"
              right={<span className="font-mono text-[10.5px] text-white/35">{assets.length} tracked</span>}
            >
              <VentureCenter assets={assets} onStatus={setAssetStatus} busyId={busyId} />
              <AssetForm onSubmit={addAsset} />
            </Card>
            <Card title="System status" subtitle="Health of the connected projects">
              <SystemStatus
                realtime={realtime}
                activityCount={activityCount}
                assetCount={assetCount}
                lastEventAt={lastEventAt}
              />
            </Card>
          </div>
        </div>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3 font-mono text-[10.5px] text-white/25">
          <span className="truncate">{SUPABASE_URL.replace('https://', '')}</span>
          <span>grants: select · insert · update — no delete</span>
        </footer>
      </main>
    </div>
  )
}
