// AnimalReportForm.jsx — Pink & white. Frontend only — no data sent anywhere.

import { useState } from 'react'
import { CheckCircle, Upload, AlertTriangle } from 'lucide-react'
import Button from '../common/Button'

const INITIAL = { animalCategory: '', incidentType: '', description: '', location: '', contactName: '', contactPhone: '', contactEmail: '', photoPreview: null }
const ANIMAL_CATEGORIES = ['Dog', 'Cat', 'Bird', 'Cow', 'Horse', 'Rabbit', 'Wild Animal', 'Other']
const INCIDENT_TYPES    = ['Injured', 'Sick', 'Abandoned', 'Trapped', 'Abused', 'Stray in danger', 'Other']

export default function AnimalReportForm() {
  const [form, setForm]           = useState(INITIAL)
  const [errors, setErrors]       = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm(prev => ({ ...prev, photoPreview: reader.result }))
    reader.readAsDataURL(file)
  }

  function validate() {
    const required = ['animalCategory', 'incidentType', 'description', 'location', 'contactPhone']
    const errs = {}
    required.forEach(f => { if (!form[f].trim()) errs[f] = 'This field is required.' })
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
        <span className="text-5xl block mb-3 animate-float">🐾</span>
        <CheckCircle size={40} className="text-[#d63384] mx-auto mb-3" />
        <h3 className="text-xl font-bold text-[#1f2937] mb-2">Report Submitted!</h3>
        <p className="text-[#6b7280] mb-4 leading-relaxed">
          Thank you for reporting. This is a demonstration — no data has been stored or transmitted.
        </p>
        <Button onClick={() => { setForm(INITIAL); setSubmitted(false) }} variant="outline">
          Submit Another Report
        </Button>
      </div>
    )
  }

  const base = 'w-full rounded-lg border px-3 py-2.5 text-sm text-[#1f2937] focus:outline-none focus:ring-2 focus:ring-[#d63384] transition'
  const inp  = (err) => `${base} ${err ? 'border-red-400 bg-red-50' : 'border-[#fce7f3] bg-white'}`

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          <strong>Demonstration only.</strong> This form does not transmit or store any data.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <F label="Animal Category" error={errors.animalCategory} required>
          <select name="animalCategory" value={form.animalCategory} onChange={handleChange} className={inp(errors.animalCategory)}>
            <option value="">Select category</option>
            {ANIMAL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </F>
        <F label="Incident Type" error={errors.incidentType} required>
          <select name="incidentType" value={form.incidentType} onChange={handleChange} className={inp(errors.incidentType)}>
            <option value="">Select type</option>
            {INCIDENT_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </F>
      </div>

      <F label="Description" error={errors.description} required>
        <textarea name="description" value={form.description} onChange={handleChange} rows={4}
          placeholder="Describe the animal's condition and situation..." className={inp(errors.description)} />
      </F>

      <F label="Location / Address" error={errors.location} required>
        <input type="text" name="location" value={form.location} onChange={handleChange}
          placeholder="Street, landmark, city..." className={inp(errors.location)} />
      </F>

      <div>
        <label className="block text-sm font-medium text-[#374151] mb-1.5">Photograph (optional)</label>
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#fce7f3]
                          rounded-xl p-6 cursor-pointer hover:border-[#d63384] transition-colors bg-[#fdf2f8]">
          {form.photoPreview
            ? <img src={form.photoPreview} alt="Preview" className="max-h-40 rounded-lg object-cover" />
            : (<><Upload size={24} className="text-[#d63384] mb-2 opacity-50" />
               <span className="text-sm text-[#6b7280]">Click to upload a photo</span>
               <span className="text-xs text-[#9ca3af] mt-1">JPG, PNG up to 5MB</span></>)
          }
          <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
        </label>
      </div>

      <div className="border-t border-[#fce7f3] pt-5">
        <p className="text-sm font-semibold text-[#374151] mb-4">Your Contact Information</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <F label="Your Name">
            <input type="text" name="contactName" value={form.contactName} onChange={handleChange}
              placeholder="Full name" className={inp()} />
          </F>
          <F label="Phone Number" error={errors.contactPhone} required>
            <input type="tel" name="contactPhone" value={form.contactPhone} onChange={handleChange}
              placeholder="+91 XXXXX XXXXX" className={inp(errors.contactPhone)} />
          </F>
          <F label="Email Address">
            <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange}
              placeholder="you@example.com" className={inp()} />
          </F>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">Submit Report</Button>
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
