import { ref, watchEffect } from 'vue'
import { messages } from '../locales/messages'
import type { Locale, MessageKey } from '../locales/messages'

type Theme = 'auto' | 'light' | 'dark'
function readPreference(key: string): string | null {
  try { return localStorage.getItem('co.' + key) } catch { return null }
}
function savePreference(key: string, value: string) {
  try { localStorage.setItem('co.' + key, value) } catch { /* storage can be disabled */ }
}
export const isLocale = (value: unknown): value is Locale => value === 'zh' || value === 'en'
const savedLanguage = readPreference('language')
export const locale = ref<Locale>(isLocale(savedLanguage) ? savedLanguage : /^zh(?:-|$)/i.test(navigator.language) ? 'zh' : 'en')
const savedTheme = readPreference('theme')
export const theme = ref<Theme>(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'auto')
export function t(key: MessageKey): string { return messages[locale.value][key] }
export function chooseLocale(value: Locale) {
  locale.value = value
  savePreference('language', value)
}
watchEffect(() => { document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en' })
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
  savePreference('theme', theme.value)
})
