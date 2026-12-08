// Volunteer.jsx — Pawfie.in volunteer page with underlying VolunteerForm locked until backend onboarding opens.

import { Users } from 'lucide-react'
import Container from '../components/common/Container'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'
import VolunteerForm from '../components/forms/VolunteerForm'

const PERKS = [
  { emoji: '🐾', text: 'Support rescue, shelter care, and local feeding coordination' },
  { emoji: '🩺', text: 'Assist veterinary awareness camps and vaccination drives' },
  { emoji: '🤝', text: 'Collaborate with vetted animal-welfare volunteers near you' },
  { emoji: '💗', text: 'Help build reliable local care networks across India' },
]

export default function Volunteer() {
  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
                <Users size={18} aria-hidden="true" />
                Volunteer Network
              </span>
              <ComingSoonBadge label="Onboarding via Waitlist" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-4 animate-fadeInUp">
              Stand With Every Life We Save
            </h1>
            <p className="text-[#6A4853] leading-relaxed mb-6 animate-fadeInUp-d1">
              Volunteers are the heartbeat of animal protection. Full volunteer onboarding opens alongside our regional partner network — reserve your spot through the Pawfie.in waitlist today.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PERKS.map((p) => (
                <div
                  key={p.text}
                  className="flex items-start gap-3 bg-white border border-[#FAD4E2] rounded-xl p-3.5"
                >
                  <span className="text-xl shrink-0">{p.emoji}</span>
                  <p className="text-sm text-[#2B1018]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Locked Volunteer Form */}
      <section className="py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-[#2B1018] mb-6">Volunteer Registration</h2>
            <LockedOverlay
              badge="Coming Soon"
              title="Direct Volunteer Portal Launching Soon"
              description="Our standalone volunteer application portal is locked while regional rescue chapters are onboarded. Use the main Pawfie.in waitlist and select 'Rescue Volunteer / NGO' to get early onboarding access."
              ctaLabel="Join Waitlist as Volunteer"
            >
              <div className="bg-white p-6 md:p-8">
                <VolunteerForm />
              </div>
            </LockedOverlay>
          </div>
        </Container>
      </section>
    </div>
  )
}
