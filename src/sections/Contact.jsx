import { useState } from 'react'
import Reveal from '../components/Reveal'
import Socials from '../components/Socials'
import { useSettings } from '../context/Settings'
import { profile } from '../data/data'

export default function Contact() {
  const { d } = useSettings()
  const c = d.contact
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // Sends the form to Formspree (set VITE_FORMSPREE_ID in .env)
  async function submit(e) {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`, {
        method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent'); form.reset()
    } catch { setStatus('error') }
  }

  return (
    <section id="contact" className="section">
      <Reveal><h2 className="h2">{c.title}</h2></Reveal>
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="text-slate-600 dark:text-slate-400">{c.intro}</p>
          <a href={'mailto:' + profile.email} className="accent mt-4 block font-mono">{profile.email}</a>
          <Socials className="mt-5" />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm">{c.name}<input className="field mt-1" name="name" required /></label>
            <label className="block text-sm">{c.email}<input className="field mt-1" type="email" name="email" required /></label>
            <label className="block text-sm">{c.message}<textarea className="field mt-1" name="message" rows="4" required /></label>
            <button className="btn btn-primary" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.send}</button>
            <p role="status" className="text-sm">{status === 'sent' && <span className="accent">{c.sent}</span>}{status === 'error' && <span className="text-red-500">{c.error}</span>}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
