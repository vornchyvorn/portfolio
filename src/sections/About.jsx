import Reveal from '../components/Reveal'
import { useSettings } from '../context/Settings'

export default function About() {
  const { d } = useSettings()
  const a = d.about
  return (
    <section id="about" className="section">
      <Reveal><h2 className="h2">{a.title}</h2></Reveal>
      <div className="grid gap-8 md:grid-cols-2">
        <Reveal>
          <p className="leading-8 text-slate-600 dark:text-slate-400">{a.bio}</p>
          <p className="accent mt-4 font-mono text-sm">🎓 {a.education}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-3 gap-4">
            {a.stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center">
                <div className="accent text-3xl font-extrabold">{s.value}</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
