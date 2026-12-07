'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let exitTimer: ReturnType<typeof setTimeout>
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const visibleDuration = reducedMotion ? 300 : 1800
    const hide = () => {
      setLeaving(true)
      exitTimer = setTimeout(() => setVisible(false), reducedMotion ? 100 : 650)
    }
    const minimumTimer = setTimeout(hide, visibleDuration)

    return () => {
      clearTimeout(minimumTimer)
      clearTimeout(exitTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`preloader${leaving ? ' preloader-leaving' : ''}`} role="status" aria-label="Loading Nest Structures">
      <div className="preloader-mark">
        <img src="/logo-preloader.png" alt="Nest Structures" />
      </div>
      <div className="preloader-line" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}
