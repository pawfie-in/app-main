// DoctorDetails.jsx — Locked profile view until verified clinician records are integrated.

import { useParams, Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Star, ArrowLeft } from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import LockedOverlay from '../components/common/LockedOverlay'
import { doctors } from '../data/doctors'

export default function DoctorDetails() {
  const { id } = useParams()
  const doctor = doctors.find((d) => d.id === Number(id)) || doctors[0]

  const {
    name,
    specialisation,
    qualifications,
    experience,
    hospital,
    location,
    city,
    phone,
    email,
    languages,
    about,
    initials,
    color,
    rating,
    reviews,
  } = doctor

  return (
    <div className="min-h-screen bg-[#FFF7FA] py-10">
      <Container>
        <Link
          to="/find-doctor"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6A4853] hover:text-[#77001E] transition-colors mb-6"
        >
          <ArrowLeft size={15} /> Back to Veterinary Directory
        </Link>

        <LockedOverlay
          badge="Coming Soon — Profile Locked"
          title="Clinician Profiles Unlock Upon Verification"
          description="Sample profile layouts are preserved for upcoming verified veterinarians. Placeholder contact details and appointment booking are disabled until real clinician records are onboarded."
          ctaLabel="Join the Waitlist"
        >
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-6 text-center">
                  <div
                    className={`w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-4 ${color}`}
                  >
                    {initials}
                  </div>
                  <h1 className="text-xl font-bold text-[#2B1018] mb-1">{name}</h1>
                  <span className="text-sm font-semibold text-[#77001E] bg-[#FCAECB]/50 px-3 py-1 rounded-full">
                    {specialisation}
                  </span>

                  <div className="flex items-center justify-center gap-1.5 mt-4 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(rating) ? 'text-[#FC73A2]' : 'text-gray-200'}
                        fill="currentColor"
                      />
                    ))}
                    <span className="text-sm font-semibold text-[#2B1018] ml-1">{rating}</span>
                    <span className="text-xs text-[#6A4853]">({reviews})</span>
                  </div>

                  <div className="border-t border-[#FAD4E2] pt-4 space-y-3 text-sm text-[#6A4853] text-left">
                    <p className="flex items-start gap-2">
                      <MapPin size={15} className="shrink-0 mt-0.5 text-[#77001E]" /> {location}
                    </p>
                    <p className="flex items-start gap-2">
                      <Phone size={15} className="shrink-0 mt-0.5 text-[#77001E]" /> {phone}
                    </p>
                    <p className="flex items-start gap-2">
                      <Mail size={15} className="shrink-0 mt-0.5 text-[#77001E]" /> {email}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Button className="w-full" disabled>
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-5">
                <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-5">
                  <h3 className="text-sm font-semibold text-[#2B1018] mb-2">About</h3>
                  <p className="text-sm text-[#6A4853] leading-relaxed">{about}</p>
                </div>
                <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-5">
                  <h3 className="text-sm font-semibold text-[#2B1018] mb-2">Qualifications</h3>
                  <p className="text-sm text-[#6A4853]">{qualifications}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-[#2B1018] mb-2">Experience</h3>
                    <p className="text-2xl font-bold text-[#77001E]">{experience}</p>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-[#2B1018] mb-2">Hospital / Clinic</h3>
                    <p className="text-sm font-semibold text-[#2B1018]">{hospital}</p>
                    <p className="text-xs text-[#6A4853] mt-1">{city}</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-5">
                  <h3 className="text-sm font-semibold text-[#2B1018] mb-2">Languages Spoken</h3>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((l) => (
                      <span
                        key={l}
                        className="bg-[#FFF7FA] text-[#77001E] text-xs font-medium px-3 py-1 rounded-full border border-[#FAD4E2]"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LockedOverlay>
      </Container>
    </div>
  )
}
