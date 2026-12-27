import { useEffect, useState } from 'react'

// Types each word, pauses, deletes it, then moves to the next
export default function Typing({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const w = words[i % words.length]
    let delay = del ? 35 : 75
    let fn
    if (!del && text === w) { delay = 1300; fn = () => setDel(true) }
    else if (del && text === '') { delay = 300; fn = () => { setDel(false); setI((n) => n + 1) } }
    else fn = () => setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1))
    const t = setTimeout(fn, delay)
    return () => clearTimeout(t)
  }, [text, del, i, words])

  return <span aria-label={words[i % words.length]}>{text}<span className="animate-pulse">|</span></span>
}
