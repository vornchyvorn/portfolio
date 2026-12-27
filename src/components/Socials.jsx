import { profile } from '../data/data'

const links = [['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['Telegram', profile.telegram], ['Email', 'mailto:' + profile.email]]

export default function Socials({ className = '' }) {
  return (
    <ul className={'flex flex-wrap gap-2 ' + className}>
      {links.map(([name, href]) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noreferrer"
            className="glass inline-block px-3 py-1 font-mono text-xs transition hover:border-accentDark dark:hover:border-accent">{name}</a>
        </li>
      ))}
    </ul>
  )
}
