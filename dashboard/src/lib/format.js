export const AGENTS = ['Yameen', 'Instinct', 'Owner']

export const ACTION_TYPES = [
  'deployment',
  'feature_commit',
  'pipeline_sync',
  'task_completed',
  'status_update',
]

export const ACTIVITY_STATUSES = ['in_progress', 'completed', 'blocked']

export const ASSET_CATEGORIES = [
  'prompt',
  'visual_art',
  'monetization_channel',
  'voice_workflow',
]

export const ASSET_STATUSES = ['draft', 'in_progress', 'published']

export const CATEGORY_LABEL = {
  prompt: 'Prompt',
  visual_art: 'Visual art',
  monetization_channel: 'Monetization',
  voice_workflow: 'Voice workflow',
}

export function timeAgo(iso) {
  if (!iso) return '—'
  const then = new Date(iso).getTime()
  const diff = Math.max(0, Date.now() - then)
  const s = Math.floor(diff / 1000)
  if (s < 10) return 'just now'
  if (s < 60) return s + 's ago'
  const m = Math.floor(s / 60)
  if (m < 60) return m + 'm ago'
  const h = Math.floor(m / 60)
  if (h < 24) return h + 'h ago'
  return Math.floor(h / 24) + 'd ago'
}

export function clock(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleTimeString('en-GB', { hour12: false })
}

export function initials(name) {
  const map = { Yameen: 'Y', Instinct: 'I', Owner: 'A' }
  if (map[name]) return map[name]
  return (name || '?').slice(0, 1).toUpperCase()
}

export function detailNote(details) {
  if (!details || typeof details !== 'object') return ''
  return details.note || details.message || ''
}
