// Community.jsx — Pawfie.in community page with placeholder events & NGO intake properly enclosed in LockedOverlay.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Sparkles, ArrowRight } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'

const INITIATIVES = [
  {
    emoji: '🐾',
    title: 'Community Rescue Coordination',
    desc: 'Connecting local caregivers and trained responders for safer street-animal assistance.',
    tag: 'Animal Protection',
  },
  {
    emoji: '🩺',
    title: 'Veterinary Awareness Camps',
    desc: 'Supporting preventive vaccination, deworming, and sterilization awareness drives.',
    tag: 'Medical Awareness',
  },
  {
    emoji: '🏠',
    title: 'Verified Adoption Drives',
    desc: 'Partnering with shelters so rescued animals find screened, caring families.',
    tag: 'Adoption',
  },
  {
    emoji: '📚',
    title: 'Caregiver Education',
    desc: 'Sharing reliable first-aid and pet-care guides for neighbourhoods and student groups.',
    tag: 'Education',
  },
]

const SAMPLE_EVENTS = [
  { emoji: '🐶', title: 'Community Adoption Drive', date: 'Schedule TBA', location: 'City Chapter', spots: 40 },
  { emoji: '🩺', title: 'Preventive Care Workshop', date: 'Schedule TBA', location: 'City Chapter', spots: 60 },
  { emoji: '🐾', title: 'Volunteer Orientation', date: 'Schedule TBA', location: 'Online / Local', spots: 25 },
  { emoji: '📚', title: 'First-Aid Awareness Session', date: 'Schedule TBA', location: 'Partner Venue', spots: 50 },
]

const NGO_INITIAL = { orgName: '', contactName: '', email: '', phone: '', type: '', message: '' }

export default function Community() {
  const [ngoForm, setNgoForm] = useState(NGO_INITIAL)

  function handleNgo(e) {
    const { name, value } = e.target
    setNgoForm((prev) => ({ ...prev, [name]: value }))
  }

  const inp =
    'w-full rounded-xl border border-[#FAD4E2] bg-[#FFF7FA] px-3.5 py-2.5 text-sm text-[#2B1018]'

  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
              <Users size={18} aria-hidden="true" />
              Community &amp; Partners
            </span>
            <ComingSoonBadge label="Waitlist Onboarding Active" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-3 animate-fadeInUp">
            Together for Every Life We Save
          </h1>
          <p className="text-[#6A4853] max-w-xl leading-relaxed animate-fadeInUp-d1 mb-6">
            Pawfie.in is building a trusted network of volunteers, rescuers, veterinarians, and partner NGOs. Join the waitlist to collaborate as regional chapters open.
          </p>
          <Link to="/#waitlist">
            <Button size="lg" className="animate-fadeInUp-d2">
              <Sparkles size={18} aria-hidden="true" /> Join the Waitlist
            </Button>
          </Link>
        </Container>
      </section>

      {/* Planned Initiatives */}
      <section className="py-14 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Our Focus"
            title="Planned Community Initiatives"
            subtitle="Core programmes designed around animal safety, medical literacy, and local support."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {INITIATIVES.map((item, i) => (
              <div
                key={item.title}
                className="bg-[#FFF7FA] rounded-2xl p-6 border border-[#FAD4E2] hover:shadow-md transition-all duration-200 animate-fadeInUp"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="text-3xl block mb-3">{item.emoji}</span>
                <span className="text-xs font-bold text-[#77001E] bg-[#FCAECB]/55 px-2.5 py-0.5 rounded-full mb-2 inline-block">
                  {item.tag}
                </span>
                <h3 className="font-bold text-[#2B1018] mb-1">{item.title}</h3>
                <p className="text-sm text-[#6A4853] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Locked Events Section */}
      <section className="py-14 bg-[#FFF7FA]">
        <Container>
          <SectionHeading
            eyebrow="Events Calendar"
            title="Upcoming Community Drives"
            subtitle="Live dates and city venues will appear here once regional partners confirm schedules."
          />
          <LockedOverlay
            badge="Coming Soon — Events"
            title="Community Events Schedule Opening Soon"
            description="Sample event cards are locked until real dates, partner venues, and verified organisers are confirmed."
            ctaLabel="Get Notified via Waitlist"
            minHeight="min-h-[360px]"
          >
            <div className="p-6 sm:p-8 bg-[#FFF7FA]/70">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SAMPLE_EVENTS.map((ev) => (
                  <div
                    key={ev.title}
                    className="bg-white rounded-2xl border border-[#FAD4E2] p-5 flex items-start gap-4 shadow-xs"
                  >
                    <div className="w-14 h-14 bg-[#FCAECB]/40 rounded-xl flex items-center justify-center text-2xl shrink-0">
                      {ev.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#2B1018] mb-1">{ev.title}</h4>
                      <p className="text-xs text-[#6A4853] flex items-center gap-1 mb-1">
                        <Calendar size={11} /> {ev.date}
                      </p>
                      <p className="text-xs text-[#6A4853] flex items-center gap-1 mb-2">
                        <MapPin size={11} /> {ev.location}
                      </p>
                      <span className="text-xs bg-[#FFF7FA] text-[#77001E] font-semibold px-2 py-0.5 rounded-full border border-[#FAD4E2]">
                        {ev.spots} spots
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </LockedOverlay>
        </Container>
      </section>

      {/* Locked NGO Partnership Intake */}
      <section className="py-14 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              eyebrow="Collaborate"
              title="NGO &amp; Shelter Partnership Intake"
              subtitle="Are you an animal-welfare NGO, shelter, or veterinary collective? Register interest on our waitlist while our dedicated partner portal finishes onboarding."
              centered
            />
            <LockedOverlay
              badge="Coming Soon — Partner Portal"
              title="Partner Portal Onboarding via Waitlist"
              description="The direct NGO partnership form is temporarily locked until backend review workflows are connected. Select 'Rescue Volunteer / NGO' on our waitlist to connect early."
              ctaLabel="Register NGO Interest on Waitlist"
              minHeight="min-h-[420px]"
            >
              <div className="p-6 sm:p-8 bg-white">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                        Organisation Name
                      </span>
                      <input
                        readOnly
                        name="orgName"
                        value={ngoForm.orgName}
                        onChange={handleNgo}
                        placeholder="Your NGO or Shelter name"
                        className={inp}
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                        Contact Person
                      </span>
                      <input
                        readOnly
                        name="contactName"
                        value={ngoForm.contactName}
                        onChange={handleNgo}
                        placeholder="Full name"
                        className={inp}
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                        Organisation Email
                      </span>
                      <input
                        readOnly
                        name="email"
                        value={ngoForm.email}
                        onChange={handleNgo}
                        placeholder="partner@example.org"
                        className={inp}
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                        Phone Number
                      </span>
                      <input
                        readOnly
                        name="phone"
                        value={ngoForm.phone}
                        onChange={handleNgo}
                        placeholder="+91 XXXXX XXXXX"
                        className={inp}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                      Partnership Focus
                    </span>
                    <select disabled name="type" value={ngoForm.type} onChange={handleNgo} className={inp}>
                      <option value="">Select partnership type</option>
                      <option>Animal Rescue &amp; Shelter</option>
                      <option>Veterinary Support</option>
                    </select>
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[#2B1018] mb-1">
                      About Your Organisation
                    </span>
                    <textarea
                      readOnly
                      name="message"
                      value={ngoForm.message}
                      onChange={handleNgo}
                      rows={4}
                      placeholder="Tell us about your organisation..."
                      className={inp}
                    />
                  </div>
                  <Button type="button" disabled size="lg">
                    Submit Partnership Enquiry <ArrowRight size={16} />
                  </Button>
                </form>
              </div>
            </LockedOverlay>
          </div>
        </Container>
      </section>
    </div>
  )
}
