// FindDoctor.jsx — Temporarily locked Veterinary Support Directory preserving underlying filter & card structure.

import { useState } from 'react'
import { Search, Stethoscope } from 'lucide-react'
import Container from '../components/common/Container'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'
import DoctorCard from '../components/cards/DoctorCard'
import { doctors, specialisations, cities } from '../data/doctors'

export default function FindDoctor() {
  const [search, setSearch] = useState('')
  const [spec, setSpec] = useState('All')
  const [city, setCity] = useState('All')

  const filtered = doctors.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.hospital.toLowerCase().includes(search.toLowerCase()) ||
      d.specialisation.toLowerCase().includes(search.toLowerCase())
    const matchSpec = spec === 'All' || d.specialisation === spec
    const matchCity = city === 'All' || d.city === city
    return matchSearch && matchSpec && matchCity
  })

  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
              <Stethoscope size={18} aria-hidden="true" />
              Veterinary &amp; Medical Support
            </span>
            <ComingSoonBadge label="Coming Soon — Verifying Clinicians" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-3 animate-fadeInUp">
            Verified Veterinary Directory
          </h1>
          <p className="text-[#6A4853] max-w-2xl leading-relaxed animate-fadeInUp-d1">
            We are actively onboarding licensed veterinarians, animal hospitals, and emergency clinics. Sample preview cards are temporarily locked so no unverified or fictional listings are shown as live.
          </p>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <LockedOverlay
            badge="Coming Soon"
            title="Veterinary Support Directory Is Under Verification"
            description="To guarantee accuracy for animals in need, Pawfie.in only unlocks clinic and doctor profiles after credential verification. Join the waitlist to be notified when your city goes live — or sign up as a veterinarian partner."
            ctaLabel="Join Waitlist / Partner With Us"
          >
            <div className="p-6">
              <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c7883]" />
                    <input
                      type="text"
                      readOnly
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by veterinarian, clinic or specialisation..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#FAD4E2] bg-[#FFF7FA] text-sm"
                    />
                  </div>
                  <div className="flex gap-3">
                    <select
                      disabled
                      value={spec}
                      onChange={(e) => setSpec(e.target.value)}
                      className="px-3 py-2.5 rounded-lg border border-[#FAD4E2] bg-[#FFF7FA] text-sm min-w-[160px]"
                    >
                      {specialisations.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <select
                      disabled
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="px-3 py-2.5 rounded-lg border border-[#FAD4E2] bg-[#FFF7FA] text-sm min-w-[120px]"
                    >
                      {cities.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            </div>
          </LockedOverlay>
        </Container>
      </section>
    </div>
  )
}
