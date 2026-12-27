import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { useSettings } from '../context/Settings'
import { projects } from '../data/data'
import placeholder from '../assets/project.svg'


export default function Projects() {
  const { d, lang } = useSettings()
  const p = d.projects
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((x) => filter === 'all' || x.cat === filter)
  return (
    <section id="projects" className="section">
      <Reveal><h2 className="h2">{p.title}</h2></Reveal>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {Object.entries(p.filters).map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key}
            className={'btn !px-4 !py-1.5 text-sm ' + (filter === key ? 'btn-primary' : 'btn-ghost')}>{label}</button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((x) => (
          <motion.article layout key={x.id} whileHover={{ y: -4 }} className="glass overflow-hidden">
           <img src={x.img} alt={x.title} loading="lazy" className="aspect-video w-full object-cover" />
            <div className="p-5">
              <h3 className="text-lg font-bold">{x.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{x.desc[lang]}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {x.tags.map((t) => <li key={t} className="accent font-mono text-xs">#{t}</li>)}
              </ul>
              <div className="mt-4 flex gap-4 text-sm font-semibold">
                <a className="accent hover:underline" href={x.github} target="_blank" rel="noreferrer">{p.code}</a>
                <a className="accent hover:underline" href={x.demo} target="_blank" rel="noreferrer">{p.demo}</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
