import Reveal from '../components/Reveal'
import { useSettings } from '../context/Settings'
import { skillGroups } from '../data/data'

export default function Skills() {
  const { d } = useSettings()
  return (
    <section id="skills" className="section">
      <Reveal><h2 className="h2">{d.skills.title}</h2></Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.key} delay={i * 0.05}>
            <div className="glass h-full p-5">
              <h3 className="accent mb-3 font-mono text-sm font-bold">{d.skills.groups[g.key]}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-lg border border-black/10 px-2.5 py-1 text-sm dark:border-white/10">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
