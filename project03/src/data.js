// All page text lives here.

// Pages. `id` is the part of the address after #/ (Checklist is the home page).
export const nav = [
  { id: '', label: 'Checklist' },
  { id: 'hotlines', label: 'Hotlines' },
  { id: 'find-help', label: 'Find help near you' }
]

export const hotlines = [
  { number: '988', text: 'Crisis line | call or text, 24/7' },
  { number: '211', text: 'Local help near you' },
  { number: '1-800-662-4357', text: 'Drug and alcohol help' }
]

// ---------- The guide ----------
// The sections live in src/content/*.md (see lib/content.js).
import { sections, slug } from './lib/content.js'

// The checklist: one question per section, in page order.
export const checklist = sections
export const toc = sections.map((s) => s.title)
export { sections, slug }

// ---------- Other pages ----------

// Hotlines page. Check every number on the organization's own site before publishing.
export const allHotlines = [
  { name: 'Emergency', number: '911' },
  { name: 'Crisis (call or text)', number: '988' },
  { name: 'Housing, food, bills', number: '211' },
  { name: 'Drug and alcohol help', number: '1-800-662-4357' },
  { name: 'Domestic violence', number: '1-800-799-7233' },
  { name: 'Veterans crisis (press 1)', number: '988' },
  { name: 'Mental health help (NAMI)', number: '1-800-950-6264' },
  { name: 'Social Security (SSI, SSDI)', number: '1-800-772-1213' }
]

// Find help near you page: the same 10 categories as findhelp.org.
export const helpCategories = [
  'Food', 'Housing', 'Goods', 'Transit', 'Health',
  'Money', 'Care', 'Education', 'Work', 'Legal'
]

