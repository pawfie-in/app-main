// VolunteerForm.jsx — Pink & white. Frontend only.

import { useState } from 'react'
import { CheckCircle, AlertTriangle } from 'lucide-react'
import Button from '../common/Button'

const AREAS = ['Animal Rescue', 'Animal Foster Care', 'Adoption Events', 'Health Awareness Camps', 'Community Outreach', 'Social Media & Content', 'Fundraising', 'Administrative Support']
const INITIAL = { name: '', email: '', phone: '', city: '', availability: '', message: '', areas: [] }

export default function VolunteerForm() {
  const [form, setForm]           = useState(INITIAL)
  const [errors, setErrors]       = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function toggleArea(area) {
    setForm(prev => ({
      ...prev,
      areas: prev.areas.includes(area) ? prev.areas.filter(a => a !== area) : [...prev.areas, area],
    }))
  }

  function validate() {
    const errs = {}
    if (!form.name.trim())       errs.name  = 'Required.'
    if (!form.email.trim())      errs.email = 'Required.'
    if (!form.phone.trim())      errs.phone = 'Required.'
    if (!form.city.trim())       errs.city  = 'Required.'
    if (form.areas.length === 0) errs.areas = 'Please select at least one area.'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-[#fce7f3] border border-[#d63384]/20 rounded-2xl p-8 text-center animate-bounceIn">
        <span className="text-6xl block mb-4 animate-float">🎉</span>
        <CheckCircle size={40} className="text-[#d63384] mx-auto mb-3" />
        <h3 className="text-xl font-bold text-[#1f2937] mb-2">Welcome to the Team, {form.name}!</h3>
        <p className="text-[#6b7280] mb-4 leading-relaxed">
          Demonstration only — no data has been stored or transmitted.
        </p>
        <Button onClick={() => { setForm(INITIAL); setSubmitted(false) }} variant="outline">
          Register Another Volunteer
        </Button>
      </div>
    )
  }

  const inp = (err) => `w-full rounded-lg border px-3 py-2.5 text-sm text-[#1f2937] focus:outline-none focus:ring-2 focus:ring-[#d63384] transition ${err ? 'border-red-400 bg-red-50' : 'border-[#fce7f3] bg-white'}`

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800"><strong>Demonstration only.</strong> No data is transmitted or stored.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <F label="Full Name" error={errors.name} required>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className={inp(errors.name)} />
        </F>
        <F label="Email Address" error={errors.email} required>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inp(errors.email)} />
        </F>
        <F label="Phone Number" error={errors.phone} required>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className={inp(errors.phone)} />
        </F>
        <F label="City" error={errors.city} required>
          <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" className={inp(errors.city)} />
        </F>
      </div>

      <F label="Availability">
        <select name="availability" value={form.availability} onChange={handleChange} className={inp()}>
          <option value="">Select availability</option>
          {['Weekends only', 'Weekdays only', 'Flexible', 'Evenings only'].map(o => <option key={o}>{o}</option>)}
        </select>
      </F>

      <div>
        <label className="block text-sm font-medium text-[#374151] mb-2">
          Areas of Interest <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {AREAS.map(area => (
            <button key={area} type="button" onClick={() => toggleArea(area)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
                ${form.areas.includes(area)
                  ? 'bg-[#d63384] text-white border-[#d63384] shadow-sm'
                  : 'bg-white text-[#6b7280] border-[#fce7f3] hover:border-[#d63384] hover:text-[#d63384]'
                }`}>
              {area}
            </button>
          ))}
        </div>
        {errors.areas && <p className="text-xs text-red-600 mt-1">{errors.areas}</p>}
      </div>

      <F label="Message (optional)">
        <textarea name="message" value={form.message} onChange={handleChange} rows={3}
          placeholder="Tell us a bit about yourself..." className={inp()} />
      </F>

      <Button type="submit" size="lg">🙋 Submit Volunteer Application</Button>
    </form>
  )
}

function F({ label, children, error, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#374151] mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
