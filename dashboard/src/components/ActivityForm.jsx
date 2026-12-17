import { useState } from 'react'
import { ACTION_TYPES, ACTIVITY_STATUSES, AGENTS } from '../lib/format'

export default function ActivityForm({ onSubmit }) {
  const [agent, setAgent] = useState('Instinct')
  const [actionType, setActionType] = useState('deployment')
  const [status, setStatus] = useState('in_progress')
  const [note, setNote] = useState('')
  const [repoRef, setRepoRef] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')

  async function submit(e) {
    e.preventDefault()
    setErr('')
    setOk('')
    setBusy(true)
    try {
      await onSubmit({
        agent_name: agent,
        action_type: actionType,
        status,
        details: note.trim() ? { note: note.trim() } : {},
        repo_ref: repoRef.trim() || null,
      })
      setNote('')
      setRepoRef('')
      setOk('Logged. Row is live.')
    } catch (e2) {
      setErr(e2.message || String(e2))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2.5 border-t border-white/5 px-4 py-4">
      <p className="label">Log an activity</p>
      <div className="grid grid-cols-2 gap-2.5">
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Agent</span>
          <select className="field" value={agent} onChange={(e) => setAgent(e.target.value)}>
            {AGENTS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Action</span>
          <select className="field" value={actionType} onChange={(e) => setActionType(e.target.value)}>
            {ACTION_TYPES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Status</span>
          <select className="field" value={status} onChange={(e) => setStatus(e.target.value)}>
            {ACTIVITY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Repo ref</span>
          <input
            className="field"
            placeholder="ahmedgoda#1"
            value={repoRef}
            onChange={(e) => setRepoRef(e.target.value)}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Detail</span>
        <input
          className="field"
          placeholder="What happened"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <div className="flex items-center justify-between gap-3 pt-0.5">
        <span className={'text-[11px] ' + (err ? 'text-white' : 'text-white/35')}>{err || ok}</span>
        <button className="btn btn-solid" type="submit" disabled={busy}>
          {busy ? 'Writing…' : 'Log activity'}
        </button>
      </div>
    </form>
  )
}
