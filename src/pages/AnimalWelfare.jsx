// AnimalWelfare.jsx — Pawfie.in animal protection & welfare hub.

import { Link } from 'react-router-dom'
import { PawPrint, AlertCircle, Heart, Users, ArrowRight, Shield, Lock, Sparkles } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { ComingSoonBadge } from '../components/common/LockedOverlay'

const FEATURES = [
  {
    icon: AlertCircle,
    color: 'bg-[#FCAECB]/50 text-[#77001E]',
    title: 'Report an Animal',
    desc: 'Structured distress intake designed to connect urgent cases with verified regional rescue responders.',
    to: '/report-animal',
    cta: 'Preview Locked Intake',
    soon: true,
  },
  {
    icon: Heart,
    color: 'bg-[#FD88B2]/25 text-[#77001E]',
    title: 'Adopt a Pet',
    desc: 'Browse animals rehabilitated by verified shelter partners and give them a safe forever home.',
    to: '/adoption',
    cta: 'Preview Locked Listings',
    soon: true,
  },
  {
    icon: Users,
    color: 'bg-[#FCAECB]/50 text-[#77001E]',
    title: 'Volunteer Network',
    desc: 'Support rescues, fostering, vaccination drives, and local awareness initiatives across communities.',
    to: '/volunteer',
    cta: 'View Volunteer Portal',
    soon: true,
  },
  {
    icon: Shield,
    color: 'bg-[#77001E] text-white',
    title: 'Medical Awareness',
    desc: 'Read preventive care articles, first-aid basics, and educational symptom awareness resources.',
    to: '/health-library',
    cta: 'Read Health Articles',
    soon: false,
  },
]

const PILLARS = [
  { title: 'Verified Rescue Partners', desc: 'Listing only vetted shelters and responders' },
  { title: 'Responsible Guidance', desc: 'Clear first-aid education while awaiting a vet' },
  { title: 'Early-Access Onboarding', desc: 'Recruiting local volunteers & vets via waitlist' },
]

export default function AnimalWelfare() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-16 md:py-20 border-b border-[#FAD4E2]">
        <Container>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#77001E] uppercase tracking-wide">
                <PawPrint size={18} aria-hidden="true" />
                Animal Welfare
              </span>
              <ComingSoonBadge label="Directories Launching Soon" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-4 leading-tight animate-fadeInUp">
              Every Animal Deserves Safety, Dignity, and Care
            </h1>
            <p className="text-[#6A4853] text-lg leading-relaxed mb-6 animate-fadeInUp-d1">
              Pawfie.in is building verified rescue, adoption, and veterinary-support pathways — ensuring caregivers never have to rely on guesswork or unverified listings.
            </p>
            <div className="flex flex-wrap gap-3 animate-fadeInUp-d2">
              <Link to="/#waitlist">
                <Button>
                  <Sparkles size={16} aria-hidden="true" /> Join the Waitlist
                </Button>
              </Link>
              <Link to="/health-library">
                <Button variant="outline">
                  <Shield size={16} aria-hidden="true" /> Read Health Resources
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#77001E] py-10 text-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {PILLARS.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <div className="text-lg font-bold text-white mb-1">{f.title}</div>
                <div className="text-sm text-[#FCAECB]">{f.desc}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Welfare Modules"
            title="How Pawfie.in Protects Animals"
            subtitle="Explore live educational resources today or preview upcoming welfare modules currently onboarding verified partners."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="bg-[#FFF7FA] rounded-2xl p-6 border border-[#FAD4E2] hover:border-[#FC73A2] hover:shadow-md transition-all animate-fadeInUp"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${f.color}`}>
                    <f.icon size={20} aria-hidden="true" />
                  </div>
                  {f.soon ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FCAECB]/60 text-[#77001E]">
                      <Lock size={10} aria-hidden="true" /> Coming Soon
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#77001E] text-white">
                      Available Now
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-[#2B1018] mb-2">{f.title}</h3>
                <p className="text-sm text-[#6A4853] leading-relaxed mb-4">{f.desc}</p>
                <Link
                  to={f.to}
                  className="text-sm font-semibold text-[#77001E] inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  {f.cta} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 bg-[#FFF7FA] border-t border-[#FAD4E2]">
        <Container>
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-[#2B1018] mb-3">
              Help Us Launch Verified Welfare Coverage in Your City
            </h2>
            <p className="text-[#6A4853] mb-6">
              Rescuers, shelters, veterinarians, and pet parents can join the waitlist to help shape Pawfie.in&apos;s rollout.
            </p>
            <Link to="/#waitlist">
              <Button size="lg">
                <Sparkles size={18} aria-hidden="true" /> Join the Waitlist
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  )
}
