// PageLoader.jsx — Intro preloader: flashes 0 -> 100, bursts out "Pawfie.in", then reveals the site.

import { useEffect, useState } from 'react'
import { PawPrint } from 'lucide-react'
import pawfieLogo from '../../assets/images/pawfie-logo.png'

const BURST_PARTICLES = [
  { tx: '-130px', ty: '-95px', size: 20, delay: '0s' },
  { tx: '135px',  ty: '-90px', size: 18, delay: '0.03s' },
  { tx: '-155px', ty: '20px',  size: 16, delay: '0.05s' },
  { tx: '160px',  ty: '25px',  size: 20, delay: '0.04s' },
  { tx: '-105px', ty: '115px', size: 18, delay: '0.06s' },
  { tx: '110px',  ty: '110px', size: 16, delay: '0.02s' },
  { tx: '0px',    ty: '-145px', size: 22, delay: '0.04s' },
  { tx: '0px',    ty: '140px', size: 18, delay: '0.05s' },
]

function getInitialPhase() {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'done'
  }
  return 'counting'
}

export default function PageLoader({ onComplete }) {
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState(getInitialPhase)

  useEffect(() => {
    if (getInitialPhase() === 'done') {
      onComplete?.()
      return undefined
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const countDuration = 1250
    const startTime = performance.now()
    let rafId = 0
    let burstTimer = 0
    let exitTimer = 0

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / countDuration)
      // Ease-out curve for crisp, energetic acceleration from 0 to 100
      const eased = 1 - Math.pow(1 - progress, 2.1)
      const nextCount = Math.min(100, Math.round(eased * 100))
      setCount(nextCount)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setCount(100)
        setPhase('burst')
        burstTimer = window.setTimeout(() => {
          setPhase('exit')
          exitTimer = window.setTimeout(() => {
            setPhase('done')
            document.body.style.overflow = prevOverflow
            onComplete?.()
          }, 420)
        }, 780)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(burstTimer)
      clearTimeout(exitTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [onComplete])

  if (phase === 'done') return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Pawfie.in ${count}%`}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#77001E] overflow-hidden
                  transition-all duration-400 ease-out ${
                    phase === 'exit' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
                  }`}
    >
      {/* Ambient pink glow */}
      <div
        className="absolute w-[34rem] h-[34rem] rounded-full bg-pawfie-gradient opacity-30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {phase === 'counting' ? (
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#FCAECB] mb-4">
            For Her, In Every Life We Save
          </p>

          {/* Flashing 0 - 100 counter */}
          <div className="flex items-baseline justify-center gap-1 select-none">
            <span className="font-display text-7xl sm:text-8xl md:text-9xl font-extrabold tabular-nums tracking-tight text-white animate-counter-flash drop-shadow-[0_8px_28px_rgba(252,115,162,0.45)]">
              {String(count).padStart(2, '0')}
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-[#FD88B2]">
              %
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-52 sm:w-64 h-1.5 rounded-full bg-white/15 overflow-hidden mt-6">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FCAECB] via-[#FD88B2] to-white transition-[width] duration-75"
              style={{ width: `${count}%` }}
            />
          </div>
        </div>
      ) : (
        /* Burst-out Pawfie.in brand reveal */
        <div className="relative z-10 flex items-center justify-center">
          {/* Concentric burst rings */}
          <span
            className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border-2 border-[#FCAECB] animate-burst-ring pointer-events-none"
            aria-hidden="true"
          />
          <span
            className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border-2 border-white/75 animate-burst-ring-d1 pointer-events-none"
            aria-hidden="true"
          />

          {/* Radial paw particles */}
          {BURST_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute text-[#FCAECB] animate-burst-particle pointer-events-none"
              style={{
                '--tx': p.tx,
                '--ty': p.ty,
                animationDelay: p.delay,
              }}
              aria-hidden="true"
            >
              <PawPrint size={p.size} fill="currentColor" />
            </span>
          ))}

          {/* Bursting Pawfie.in wordmark + logo */}
          <div className="animate-pawfie-burst flex flex-col items-center text-center px-6">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <img
                src={pawfieLogo}
                alt="Pawfie.in"
                className="w-14 h-14 sm:w-18 sm:h-18 object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
              />
              <span className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_8px_28px_rgba(252,115,162,0.45)]">
                Pawfie<span className="text-[#FD88B2]">.in</span>
              </span>
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#FCAECB]">
              For Her, In Every Life We Save.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
