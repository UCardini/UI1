// Which checklist items are checked, keyed by section title. Saved in this browser.
import { checklist } from '../data.js'

function load() {
  try { return JSON.parse(localStorage.getItem('checklist')) ?? {} } catch { return {} }
}

export const done = $state(load())

export function save() {
  try { localStorage.setItem('checklist', JSON.stringify(done)) } catch {}
}

export function clear() {
  for (const k in done) delete done[k]
  save()
}

export const total = checklist.length
export const doneCount = () => checklist.filter((c) => done[c.title]).length
