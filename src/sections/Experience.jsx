import Reveal from '../components/Reveal'
import { useSettings } from '../context/Settings'

export default function Experience() {
  const { d } = useSettings()
  const e = d.experience
  return (
    <section id="experience" className="section">
      <Reveal><h2 className="h2">{e.title}</h2></Reveal>
      {/* Vertical timeline: each item is a dot on a left border line */}
      <ol className="ml-3 border-l border-black/15 dark:border-white/15">
        {e.items.map((it, i) => (
          <li key={it.title} className="relative mb-8 ml-6">
            <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-accentDark dark:bg-accent" />
            <Reveal delay={i * 0.05}>
              <p className="accent font-mono text-sm">{it.date}</p>
              <h3 className="text-lg font-bold">{it.title} <span className="font-normal text-slate-500">· {it.place}</span></h3>
              <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-400">{it.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
