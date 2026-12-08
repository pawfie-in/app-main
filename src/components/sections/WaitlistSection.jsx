// WaitlistSection.jsx — Prominent, honest waitlist signup flow for Pawfie.in.

import { useState } from 'react'
import { CheckCircle2, AlertCircle, ArrowRight, HeartHandshake } from 'lucide-react'
import Container from '../common/Container'
import Button from '../common/Button'
import {
  WAITLIST_ROLES,
  validateWaitlistEntry,
  submitWaitlistEntry,
} from '../../services/waitlistService'

const INITIAL_FORM = {
  name: '',
  email: '',
  city: '',
  role: 'pet-parent',
  consent: true,
}

export default function WaitlistSection({ compact = false }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [result, setResult] = useState(null)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (serverError) setServerError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validateWaitlistEntry(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    setServerError('')
    try {
      const response = await submitWaitlistEntry(form)
      setResult(response)
    } catch (err) {
      setServerError(err.message || 'Something went wrong while submitting your request.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (err) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-[#2B1018] placeholder:text-[#9c7883]
     focus:outline-none focus:ring-2 focus:ring-[#77001E] transition-colors
     ${err ? 'border-red-500 bg-red-50' : 'border-[#FAD4E2] bg-[#FFF7FA] focus:bg-white'}`

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className={`${compact ? 'py-12' : 'py-16 md:py-24'} bg-gradient-to-b from-[#FFF7FA] via-[#FFF2F6] to-[#FFEBF2] relative overflow-hidden`}
    >
      {/* Subtle light blush glows */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#FCAECB]/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-[#FD88B2]/20 blur-3xl pointer-events-none" />

      <Container className="relative">
        <div className="bg-white rounded-[2rem] shadow-xl shadow-[#77001E]/8 border border-[#FAD4E2] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left intro column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FCAECB]/50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#77001E] mb-4">
                <HeartHandshake size={14} aria-hidden="true" />
                Early Access Waitlist
              </span>

              <h2
                id="waitlist-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B1018] leading-tight mb-4"
              >
                Join the <span className="text-[#77001E]">Pawfie.in</span> Waitlist
              </h2>

              <p className="text-[#6A4853] leading-relaxed mb-6">
                We are building a trusted ecosystem for animal protection, medical awareness, and verified veterinary support across India. Reserve early access as we onboard genuine partners and clinicians.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  'Priority access when verified veterinary listings open',
                  'Updates on curated pet health & emergency first-aid guides',
                  'Early invitations for vets, rescuers, and welfare partners',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#2B1018]">
                    <CheckCircle2 size={17} className="text-[#77001E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FFF7FA] border border-[#FAD4E2] p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#77001E] mb-1">
                  For Her, In Every Life We Save.
                </p>
                <p className="text-xs text-[#6A4853] leading-relaxed">
                  Early access updates only — no spam, and your details are never shared with third parties.
                </p>
              </div>
            </div>

            {/* Right form column */}
            <div className="lg:col-span-7">
              {result && result.stored ? (
                <div
                  className="rounded-2xl border-2 border-[#FCAECB] bg-[#FFF7FA] p-6 sm:p-8 text-center"
                  role="status"
                  aria-live="polite"
                >
                  {/* Animated Tick Mark Confirmation */}
                  <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center animate-check-pop">
                    <span
                      className="absolute inset-0 rounded-full bg-[#FCAECB]/60 animate-check-pulse pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="relative w-20 h-20 rounded-full bg-[#FCAECB]/35 flex items-center justify-center shadow-sm">
                      <svg
                        viewBox="0 0 54 54"
                        className="w-16 h-16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="27"
                          cy="27"
                          r="24"
                          stroke="#FC73A2"
                          strokeWidth="3"
                          strokeLinecap="round"
                          className="animate-check-circle"
                          transform="rotate(-90 27 27)"
                        />
                        <path
                          d="M17 28L23.5 34.5L37.5 20.5"
                          stroke="#77001E"
                          strokeWidth="3.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="animate-check-tick"
                        />
                      </svg>
                    </div>
                  </div>

                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FCAECB]/60 text-[#77001E] mb-2">
                    Submitted
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#2B1018] mb-2">
                    Thank you, {result.payload.name}!
                  </h3>

                  <p className="text-sm text-[#6A4853] leading-relaxed mb-5 max-w-md mx-auto">
                    {result.message}
                  </p>

                  <div className="bg-white rounded-xl border border-[#FAD4E2] p-4 text-xs sm:text-sm text-[#2B1018] space-y-1.5 text-left max-w-md mx-auto">
                    <p>
                      <span className="font-semibold text-[#77001E]">Email:</span> {result.payload.email}
                    </p>
                    <p>
                      <span className="font-semibold text-[#77001E]">Role:</span>{' '}
                      {WAITLIST_ROLES.find((r) => r.id === result.payload.role)?.label || result.payload.role}
                    </p>
                    {result.payload.city && (
                      <p>
                        <span className="font-semibold text-[#77001E]">City:</span> {result.payload.city}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#FFF7FA]/60 rounded-2xl border border-[#FAD4E2] p-5 sm:p-7 space-y-5"
                  noValidate
                >
                  {serverError && (
                    <div
                      className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-700"
                      role="alert"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="waitlist-name" className="block text-sm font-semibold text-[#2B1018] mb-1.5">
                        Full Name <span className="text-[#77001E]">*</span>
                      </label>
                      <input
                        id="waitlist-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'waitlist-name-err' : undefined}
                        className={inputClass(errors.name)}
                      />
                      {errors.name && (
                        <p id="waitlist-name-err" className="text-xs text-red-600 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="waitlist-email" className="block text-sm font-semibold text-[#2B1018] mb-1.5">
                        Email Address <span className="text-[#77001E]">*</span>
                      </label>
                      <input
                        id="waitlist-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'waitlist-email-err' : undefined}
                        className={inputClass(errors.email)}
                      />
                      {errors.email && (
                        <p id="waitlist-email-err" className="text-xs text-red-600 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="waitlist-city" className="block text-sm font-semibold text-[#2B1018] mb-1.5">
                      City / Region <span className="text-xs font-normal text-[#6A4853]">(Optional)</span>
                    </label>
                    <input
                      id="waitlist-city"
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="e.g., Bengaluru, Mumbai, Delhi"
                      autoComplete="address-level2"
                      className={inputClass()}
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#2B1018] mb-2">
                      I am joining as <span className="text-[#77001E]">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {WAITLIST_ROLES.map((role) => {
                        const active = form.role === role.id
                        return (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, role: role.id }))
                              if (errors.role) setErrors((prev) => ({ ...prev, role: '' }))
                            }}
                            aria-pressed={active}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer
                              ${
                                active
                                  ? 'bg-[#77001E] text-white border-[#77001E] shadow-sm'
                                  : 'bg-white text-[#2B1018] border-[#FAD4E2] hover:border-[#FC73A2]'
                              }`}
                          >
                            {role.label}
                          </button>
                        )
                      })}
                    </div>
                    {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role}</p>}
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#6A4853]">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 rounded border-[#FAD4E2] text-[#77001E] focus:ring-[#77001E]"
                      />
                      <span>
                        Notify me when Pawfie.in launches verified veterinary support and animal-welfare tools.
                      </span>
                    </label>
                    {errors.consent && <p className="text-xs text-red-600 mt-1">{errors.consent}</p>}
                  </div>

                  <div className="pt-1">
                    <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
                      {submitting ? 'Submitting...' : 'Join the Waitlist'}
                      <ArrowRight size={17} aria-hidden="true" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
