import { useSettings } from '../context/Settings'
import { profile } from '../data/data'

const ids = ['about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const { d, lang, theme, toggleLang, toggleTheme } = useSettings()
  const link = 'hover:text-accentDark dark:hover:text-accent'
  const small = 'btn btn-ghost !px-3 !py-1.5 text-sm'
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-lg dark:border-white/10 dark:bg-[#060b18]/70">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="accent font-mono font-bold">&lt;{profile.name} /&gt;</a>
        <ul className="hidden gap-6 text-sm md:flex">
          {ids.map((id) => <li key={id}><a className={link} href={'#' + id}>{d.nav[id]}</a></li>)}
        </ul>
        <div className="flex gap-2">
          <button className={small} onClick={toggleLang} aria-label="Switch language">{lang === 'en' ? 'ខ្មែរ' : 'EN'}</button>
          <button className={small} onClick={toggleTheme} aria-label="Toggle light and dark theme">{theme === 'dark' ? '☀' : '☾'}</button>
        </div>
      </nav>
      {/* Scrollable link row for small screens */}
      <ul className="flex gap-5 overflow-x-auto px-5 pb-2 text-sm md:hidden">
        {ids.map((id) => <li key={id} className="shrink-0"><a className={link} href={'#' + id}>{d.nav[id]}</a></li>)}
      </ul>
    </header>
  )
}
