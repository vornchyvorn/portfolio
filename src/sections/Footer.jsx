import Socials from '../components/Socials'
import { useSettings } from '../context/Settings'
import { profile } from '../data/data'

export default function Footer() {
  const { d } = useSettings()
  return (
    <footer className="border-t border-black/10 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. {d.footer}</p>
        <Socials />
      </div>
    </footer>
  )
}
