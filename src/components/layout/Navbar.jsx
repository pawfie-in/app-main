// Navbar.jsx — Sticky Pawfie.in navigation bar with brand logo, accessible links, and Waitlist CTA.

import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import pawfieLogo from '../../assets/images/pawfie-logo.png'

const NAV_LINKS = [
  { label: 'Home',              to: '/' },
  { label: 'Animal Welfare',    to: '/animal-welfare' },
  { label: 'Medical Awareness', to: '/medical-awareness' },
  { label: 'Vet Support',       to: '/find-doctor', soon: true },
  { label: 'Community',         to: '/community' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 ${
      isActive ? 'text-[#77001E] font-semibold' : 'text-[#5E3A45] hover:text-[#77001E]'
    }`

  return (
    <header
      className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'shadow-md shadow-[#FD88B2]/15 border-b border-[#FAD4E2]' : 'border-b border-[#FAD4E2]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Pawfie.in Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <img
              src={pawfieLogo}
              alt="Pawfie.in logo"
              className="w-10 h-10 object-contain group-hover:scale-105 transition-transform duration-200 drop-shadow-sm"
            />
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-[#2B1018]">
                Pawfie<span className="text-[#FC73A2]">.in</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#77001E] mt-0.5 hidden sm:block">
                For Her, In Every Life We Save
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={linkClass}
              >
                <span>{link.label}</span>
                {link.soon && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#FCAECB]/60 text-[#77001E]">
                    Soon
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/#waitlist"
              className="inline-flex items-center gap-1.5 bg-[#77001E] text-white text-sm font-semibold
                         px-4 py-2.5 rounded-xl hover:bg-[#5A0016] transition-colors duration-150 shadow-sm shadow-[#77001E]/20"
            >
              <Sparkles size={15} aria-hidden="true" />
              Join Waitlist
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-xl text-[#77001E] hover:bg-[#FFF0F5] transition-colors cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`lg:hidden bg-white border-t border-[#FAD4E2] overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-3" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              <span>{link.label}</span>
              {link.soon && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#FCAECB]/60 text-[#77001E]">
                  Soon
                </span>
              )}
            </NavLink>
          ))}
          <Link
            to="/#waitlist"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-1.5 bg-[#77001E] text-white text-sm font-semibold
                       px-4 py-2.5 rounded-xl w-full sm:w-fit mt-1"
          >
            <Sparkles size={15} aria-hidden="true" />
            Join the Waitlist
          </Link>
        </nav>
      </div>
    </header>
  )
}
