import Reveal from '../components/Reveal'
import Typing from '../components/Typing'
import Socials from '../components/Socials'
import Avatar from '../components/Avatar'
import { useSettings } from '../context/Settings'
import { profile } from '../data/data'

export default function Hero() {
  const { d, lang } = useSettings()
  const h = d.hero
  const code = `const developer = {\n  name: "${profile.name}",\n  role: "${h.roles[0]}",\n  stack: ["React", "Node.js", "Python"],\n  learning: "AI",\n  openToWork: true,\n};`
  return (
    <section id="home" className="section grid items-center gap-10 pt-16 md:grid-cols-2 md:pt-28">
      <Reveal>
        <p className="glass accent mb-4 inline-flex items-center gap-2 px-3 py-1 font-mono text-xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accentDark dark:bg-accent" />
          {lang === 'en' ? 'AI ready' : 'AI រួចរាល់'}
        </p>
        <p className="accent font-mono">{h.greeting}</p>
        <h1 className="mt-2 bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-600 bg-[length:200%_auto] bg-clip-text pb-1 text-4xl font-extrabold text-transparent animate-shimmer dark:from-sky-400 dark:via-blue-500 dark:to-cyan-300 md:text-6xl">{profile.name}</h1>
        <p className="accent mt-3 min-h-[2rem] font-mono text-xl"><Typing words={h.roles} /></p>
        <p className="mt-4 max-w-md text-slate-600 dark:text-slate-400">{h.tagline}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#projects">{h.cta}</a>
          <a className="btn btn-ghost" href={profile.cv} download>{h.cv}</a>
        </div>
        <Socials className="mt-6" />
      </Reveal>
      <Reveal delay={0.15} className="space-y-6">
        <Avatar />
        {/* Terminal-style card with an AI "scanning" line */}
        <div className="glass relative overflow-hidden font-mono text-sm shadow-[0_0_60px_-20px_#4da3ff]">
          <div className="pointer-events-none absolute inset-x-0 h-16 animate-scan bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" aria-hidden="true" />
          <div className="flex items-center gap-1.5 border-b border-black/10 p-3 dark:border-white/10">
            <i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-slate-500">about.js</span>
          </div>
          <pre className="relative overflow-x-auto p-5 leading-7"><code>{code}</code></pre>
        </div>
      </Reveal>
    </section>
  )
}
