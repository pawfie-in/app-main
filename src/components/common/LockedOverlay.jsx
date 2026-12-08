// LockedOverlay.jsx — Displays a clear "Coming Soon" lock over data-dependent
// mock/placeholder modules while preserving underlying components for future activation.
// Uses CSS Grid cell overlap so the outer container ALWAYS encloses both the blurred
// preview and the centered Coming Soon modal cleanly without clipping on any viewport.

import { Link } from 'react-router-dom'
import { Lock, Sparkles, ArrowRight } from 'lucide-react'
import Button from './Button'

export function ComingSoonBadge({ label = 'Coming Soon', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#FCAECB]/60 border border-[#FD88B2]
                  px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#77001E] ${className}`}
    >
      <Lock size={12} aria-hidden="true" />
      {label}
    </span>
  )
}

export default function LockedOverlay({
  badge = 'Coming Soon',
  title = 'Verified Data Onboarding in Progress',
  description = 'This module is currently locked while we verify real-world records. Placeholder previews are blurred and disabled to ensure you only see trusted information.',
  ctaLabel = 'Join the Waitlist for Early Access',
  ctaTo = '/#waitlist',
  children,
  minHeight = 'min-h-[380px]',
}) {
  return (
    <div
      className={`relative grid rounded-3xl overflow-hidden border border-[#FAD4E2] bg-white shadow-sm ${minHeight}`}
    >
      {/* Layer 1: Underlying component preserved intact, blurred and non-interactive */}
      <div
        className="col-start-1 row-start-1 w-full blur-[7px] opacity-45 saturate-75 pointer-events-none select-none"
        aria-hidden="true"
        inert=""
      >
        {children}
      </div>

      {/* Layer 2: Frosted lock overlay sharing the same grid cell so parent expands to fit */}
      <div className="col-start-1 row-start-1 relative z-10 w-full h-full bg-gradient-to-b from-white/75 via-[#FFF7FA]/85 to-[#FCAECB]/35 backdrop-blur-[2px] flex items-center justify-center p-5 sm:p-8 lg:p-10">
        <div className="max-w-lg w-full bg-white/95 backdrop-blur-md rounded-2xl border-2 border-[#FCAECB] shadow-xl shadow-[#77001E]/10 p-6 sm:p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-pawfie-gradient flex items-center justify-center shadow-md shadow-[#FC73A2]/30">
            <Lock size={24} className="text-white" aria-hidden="true" />
          </div>

          <ComingSoonBadge label={badge} className="mb-3" />

          <h3 className="text-xl sm:text-2xl font-bold text-[#2B1018] mb-2.5">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-[#6A4853] leading-relaxed mb-6">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to={ctaTo} className="w-full sm:w-auto">
              <Button size="md" className="w-full sm:w-auto">
                <Sparkles size={16} aria-hidden="true" />
                {ctaLabel}
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
