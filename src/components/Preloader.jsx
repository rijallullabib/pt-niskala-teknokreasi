import { useEffect, useState } from 'react'
import Logo from './Logo'

const KEY = 'niskala-intro'

const seenBefore = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function Preloader() {
  const [off, setOff] = useState(seenBefore)

  useEffect(() => {
    if (off) return
    const t = setTimeout(() => {
      setOff(true)
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* storage bisa diblokir */
      }
    }, 800)
    return () => clearTimeout(t)
  }, [off])

  return (
    <div className={`pre ${off ? 'off' : ''}`} aria-hidden={off}>
      <div className="in">
        <Logo size={84} />
        NISKALA JAGADDHITA
        <div className="bar">
          <i />
        </div>
      </div>
    </div>
  )
}
