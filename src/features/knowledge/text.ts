import { locale } from '../../app/preferences'
import type { Cell } from '../../core/catalog'
export const local = (zh:string,en:string) => locale.value==='zh'?zh:en
export function display(value:Cell|undefined):string {
  if (value===undefined) return ''
  if (typeof value==='string'||typeof value==='number') return String(value)
  if (value.length===2 && value.every(v=>typeof v==='string')) return String(value[locale.value==='zh'?0:1])
  return value.map(display).join(' · ')
}
export function validSource(url:string) { return /^https?:\/\//i.test(url) }
