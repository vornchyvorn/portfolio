import { useState } from 'react'
import { profile } from '../data/data'

// Round profile photo with a rotating glow ring.
// Put your photo at public/profile.jpg (square, at least 400x400). Falls back to a silhouette if missing.
export default function Avatar() {
  const [ok, setOk] = useState(true)
  return (
    <div className="relative mx-auto h-40 w-40">
      <div className="absolute -inset-1 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#4da3ff,transparent,#22d3ee,transparent,#4da3ff)] blur-[2px]" aria-hidden="true" />
      <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-slate-50 bg-slate-200 dark:border-[#060b18] dark:bg-slate-800">
        {ok ? (
          <img src={profile.photo} alt={profile.name} onError={() => setOk(false)} className="h-full w-full object-cover" />
        ) : (
          <svg viewBox="0 0 100 100" className="h-full w-full text-slate-400" role="img" aria-label={profile.name}>
            <circle cx="50" cy="38" r="18" fill="currentColor" />
            <path d="M14 100c0-22 16-36 36-36s36 14 36 36z" fill="currentColor" />
          </svg>
        )}
      </div>
    </div>
  )
}
