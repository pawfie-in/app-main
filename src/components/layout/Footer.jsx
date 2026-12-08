// Footer.jsx — Maroon (#77001E) & pink branded footer for Pawfie.in.

import { Link } from 'react-router-dom'
import { Heart, PawPrint, Lock, Sparkles } from 'lucide-react'
import pawfieLogo from '../../assets/images/pawfie-logo.png'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = {
  Platform: [
    { label: 'Animal Welfare', to: '/animal-welfare' },
    { label: 'Medical Awareness', to: '/medical-awareness' },
    { label: 'Vet Support Directory', to: '/find-doctor', badge: 'Soon' },
    { label: 'Community & NGOs', to: '/community', badge: 'Soon' },
  ],
  Resources: [
    { label: 'Health Library', to: '/health-library' },
    { label: 'Symptom Explorer', to: '/symptom-explorer' },
    { label: 'Why Pawfie.in', to: '/#mission' },
    { label: 'Contact & Channels', to: '/contact' },
  ],
  'Early Access': [
    { label: 'Join the Waitlist', to: '/#waitlist' },
    { label: 'Report an Animal', to: '/report-animal', badge: 'Soon' },
    { label: 'Adoption Listings', to: '/adoption', badge: 'Soon' },
    { label: 'Volunteer Signup', to: '/volunteer', badge: 'Soon' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#77001E] text-[#FCAECB] relative overflow-hidden">
      {/* Subtle floating paw decorations */}
      {[
        { size: 54, top: '12%', left: '3%', delay: '0s', opacity: 0.06 },
        { size: 38, top: '64%', left: '91%', delay: '1.4s', opacity: 0.06 },
        { size: 46, top: '78%', left: '18%', delay: '0.8s', opacity: 0.05 },
      ].map((p, i) => (
        <div
          key={i}
          className="absolute pointer-events-none animate-float"
          style={{ top: p.top, left: p.left, animationDelay: p.delay, opacity: p.opacity }}
          aria-hidden="true"
        >
          <PawPrint size={p.size} className="text-white" />
        </div>
      ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-4 group">
              <img
                src={pawfieLogo}
                alt="Pawfie.in logo"
                className="w-11 h-11 object-contain drop-shadow-md group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight block">
                  Pawfie<span className="text-[#FD88B2]">.in</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FCAECB]">
                  Animal Welfare & Vet Access
                </span>
              </div>
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.15em] text-white mb-2">
              FOR HER, IN EVERY LIFE WE SAVE.
            </p>
            <p className="text-sm leading-relaxed text-[#FCAECB]/90 mb-5">
              Building a reliable, compassionate space for animal protection, medical awareness, and verified veterinary support.
            </p>

            <Link
              to="/#waitlist"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#77001E] px-4 py-2 text-xs font-bold hover:bg-[#FFF7FA] transition-colors"
            >
              <Sparkles size={13} aria-hidden="true" />
              Join Early Access Waitlist
            </Link>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-[0.16em]">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center gap-2 text-sm text-[#FCAECB] hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/15 text-white">
                          <Lock size={9} aria-hidden="true" />
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#FCAECB]/85">
          <p>© {CURRENT_YEAR} Pawfie.in. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-center">
            For Her, In Every Life We Save{' '}
            <Heart size={12} className="text-[#FD88B2] animate-heartbeat" fill="currentColor" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}
