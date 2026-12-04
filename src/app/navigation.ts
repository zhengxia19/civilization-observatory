export const sections = [
  { key: 'knowledge', path: '/knowledge', children: [] },
  { key: 'atlas', path: '/atlas/world', children: [
    { key: 'world', path: '/atlas/world' },
    { key: 'history', path: '/atlas/history' },
  ] },
  { key: 'systems', path: '/systems/technology', children: [
    { key: 'technology', path: '/systems/technology' },
    { key: 'industry', path: '/systems/industry' },
  ] },
  { key: 'lab', path: '/lab/rebuild', children: [
    { key: 'rebuild', path: '/lab/rebuild' },
    { key: 'future', path: '/lab/future' },
  ] },
] as const

export type SectionKey = typeof sections[number]['key']
export type PageKey = SectionKey | typeof sections[number]['children'][number]['key']
