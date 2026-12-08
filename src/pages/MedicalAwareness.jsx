// MedicalAwareness.jsx — Pawfie.in medical awareness & educational resources hub.

import { Link } from 'react-router-dom'
import { BookOpen, Search, Heart, Shield, ArrowRight, AlertTriangle } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'

const FEATURES = [
  {
    icon: BookOpen,
    color: 'bg-[#FCAECB]/50 text-[#77001E]',
    title: 'Health Library',
    desc: 'Browse clear educational articles on preventive care, nutrition, and common health topics.',
    to: '/health-library',
    cta: 'Browse Articles',
  },
  {
    icon: Search,
    color: 'bg-[#FD88B2]/25 text-[#77001E]',
    title: 'Symptom Explorer',
    desc: 'Explore general educational information about common symptoms. Not a diagnostic tool.',
    to: '/symptom-explorer',
    cta: 'Explore Symptoms',
  },
  {
    icon: Shield,
    color: 'bg-[#FC73A2]/25 text-[#77001E]',
    title: 'Preventive Care',
    desc: 'Learn about vaccinations, hygiene, and everyday habits that prevent avoidable illness.',
    to: '/health-library',
    cta: 'Read Guides',
  },
  {
    icon: Heart,
    color: 'bg-[#FCAECB]/50 text-[#77001E]',
    title: 'First Aid Basics',
    desc: 'Quick-reference educational information for common urgent situations while seeking professional help.',
    to: '/health-library',
    cta: 'View First Aid',
  },
]

export default function MedicalAwareness() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-16 md:py-20 border-b border-[#FAD4E2]">
        <Container>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-[#77001E]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#77001E] uppercase tracking-wide">
                Medical Awareness
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-4 leading-tight animate-fadeInUp">
              Reliable Health Awareness You Can Understand
            </h1>
            <p className="text-[#6A4853] text-lg leading-relaxed mb-5 animate-fadeInUp-d1">
              Access clear, responsible educational resources — empowering informed awareness without replacing qualified veterinary or clinical advice.
            </p>
            <div className="flex items-start gap-3 bg-[#FFF7FA] border border-[#FC73A2] rounded-xl p-4 mb-6 animate-fadeInUp-d2">
              <AlertTriangle size={18} className="text-[#77001E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#2B1018]">
                All content is for <strong>general educational purposes only</strong>. It does not constitute veterinary or medical advice. Always consult a qualified professional.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 animate-fadeInUp-d3">
              <Link to="/health-library">
                <Button>
                  <BookOpen size={16} aria-hidden="true" /> Health Library
                </Button>
              </Link>
              <Link to="/symptom-explorer">
                <Button variant="outline">
                  <Search size={16} aria-hidden="true" /> Symptom Explorer
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Educational Resources"
            title="Stay Informed and Prepared"
            subtitle="Explore practical guides and awareness tools curated for clarity."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="bg-[#FFF7FA] rounded-2xl p-6 border border-[#FAD4E2] hover:border-[#FC73A2] hover:shadow-md transition-all animate-fadeInUp"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <f.icon size={20} aria-hidden="true" />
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
          <div className="bg-white rounded-3xl p-8 text-center max-w-xl mx-auto border border-[#FAD4E2] shadow-sm">
            <h2 className="text-xl font-bold text-[#2B1018] mb-3">
              Looking for Verified Veterinary Support?
            </h2>
            <p className="text-[#6A4853] text-sm mb-5">
              Our verified veterinary directory is launching soon. Join the Pawfie.in waitlist to be notified when clinicians go live in your city.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/#waitlist">
                <Button>Join the Waitlist</Button>
              </Link>
              <Link to="/find-doctor">
                <Button variant="outline">Preview Directory Status</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
