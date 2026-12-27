import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/data'

const Ctx = createContext(null)
export const useSettings = () => useContext(Ctx)

// localStorage can throw (private mode), so always guard it
const read = (k, fallback) => { try { return localStorage.getItem(k) || fallback } catch { return fallback } }

export function SettingsProvider({ children }) {
  const [lang, setLang] = useState(() => read('lang', 'en'))   // 'en' | 'km'
  const [theme, setTheme] = useState(() => read('theme', 'dark')) // 'dark' | 'light'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang); localStorage.setItem('theme', theme) } catch {}
  }, [lang, theme])

  const value = {
    lang, theme, d: content[lang],
    toggleLang: () => setLang((l) => (l === 'en' ? 'km' : 'en')),
    toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
