import { useState } from 'react'
import { ASSET_CATEGORIES, ASSET_STATUSES, CATEGORY_LABEL } from '../lib/format'

export default function AssetForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('prompt')
  const [assetUrl, setAssetUrl] = useState('')
  const [status, setStatus] = useState('draft')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')

  async function submit(e) {
    e.preventDefault()
    setErr('')
    setOk('')
    if (!title.trim()) {
      setErr('Title is required.')
      return
    }
    setBusy(true)
    try {
      await onSubmit({
        title: title.trim(),
        category,
        asset_url: assetUrl.trim() || null,
        status,
        metadata: note.trim() ? { note: note.trim() } : {},
      })
      setTitle('')
      setAssetUrl('')
      setNote('')
      setOk('Added to the venture center.')
    } catch (e2) {
      setErr(e2.message || String(e2))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2.5 border-t border-white/5 px-4 py-4">
      <p className="label">Add an asset</p>
      <label className="block">
        <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Title</span>
        <input className="field" placeholder="Mohamed hero portrait prompt v3" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <div className="grid grid-cols-2 gap-2.5">
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Category</span>
          <select className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
            {ASSET_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABEL[c] || c}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Status</span>
          <select className="field" value={status} onChange={(e) => setStatus(e.target.value)}>
            {ASSET_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Asset URL</span>
        <input className="field" placeholder="https://…" value={assetUrl} onChange={(e) => setAssetUrl(e.target.value)} />
      </label>
      <label className="block">
        <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">Note</span>
        <input className="field" placeholder="Milestone detail" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <div className="flex items-center justify-between gap-3 pt-0.5">
        <span className={'text-[11px] ' + (err ? 'text-white' : 'text-white/35')}>{err || ok}</span>
        <button className="btn btn-solid" type="submit" disabled={busy}>
          {busy ? 'Writing…' : 'Add asset'}
        </button>
      </div>
    </form>
  )
}
