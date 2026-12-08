// Home.jsx — Pawfie.in landing page synced to the official palette and brand imagery.
// Real image usage rule:
// - pawfie-inspiration-card.jpg is used ONLY in the Hero section.

import { Link } from 'react-router-dom'
import {
  PawPrint,
  Stethoscope,
  BookOpen,
  Users,
  ArrowRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Lock,
  CheckCircle2,
} from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'
import LockedOverlay from '../components/common/LockedOverlay'
import WaitlistSection from '../components/sections/WaitlistSection'
import DoctorCard from '../components/cards/DoctorCard'
import AnimalCard from '../components/cards/AnimalCard'
import { doctors } from '../data/doctors'
import { animals } from '../data/animals'
import inspirationCardImg from '../assets/images/pawfie-inspiration-card.jpg'

const OFFERINGS = [
  {
    icon: ShieldCheck,
    title: 'Animal Protection & Rescue',
    desc: 'Structured pathways to report injured or distressed animals and connect with verified rescue responders and foster networks.',
    to: '/animal-welfare',
    status: 'Directory Coming Soon',
    locked: true,
    accent: 'bg-[#FCAECB]/45 text-[#77001E]',
  },
  {
    icon: BookOpen,
    title: 'Medical Awareness & First Aid',
    desc: 'Clear, accessible preventive care articles and symptom awareness guides built to help caregivers act responsibly before reaching a clinic.',
    to: '/medical-awareness',
    status: 'Educational Guides Live',
    locked: false,
    accent: 'bg-[#FD88B2]/25 text-[#77001E]',
  },
  {
    icon: Stethoscope,
    title: 'Veterinary Support Access',
    desc: 'A verified directory of veterinarians, emergency clinics, and specialists — strictly vetted before going live.',
    to: '/find-doctor',
    status: 'Verification in Progress',
    locked: true,
    accent: 'bg-[#FC73A2]/25 text-[#77001E]',
  },
  {
    icon: Users,
    title: 'Community & Caregiver Network',
    desc: 'Connecting compassionate volunteers, local feeders, and partner NGOs around transparent, coordinated welfare drives.',
    to: '/community',
    status: 'Onboarding via Waitlist',
    locked: true,
    accent: 'bg-[#FCAECB]/45 text-[#77001E]',
  },
]

const COMMITMENTS = [
  {
    label: 'Verified Professionals Only',
    desc: 'We will never publish unverified vet listings or synthetic clinic contacts.',
  },
  {
    label: 'Accessible Medical Guidance',
    desc: 'Plain-language awareness resources designed for everyday caregivers and first responders.',
  },
  {
    label: 'Built With Compassion First',
    desc: 'Every workflow honors the bond between animals and the people protecting them.',
  },
]

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-[#FFF7FA] via-[#FFEBF3] to-[#FCAECB]/45 py-14 md:py-22 overflow-hidden">
        {/* Ambient pink glows */}
        <div className="absolute -top-16 right-0 w-[26rem] h-[26rem] rounded-full bg-[#FC73A2]/15 blur-3xl animate-drift pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-[22rem] h-[22rem] rounded-full bg-[#FD88B2]/20 blur-3xl animate-drift-slow pointer-events-none" />

        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white border border-[#FCAECB] text-[#77001E] text-xs font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full mb-5 shadow-sm animate-fadeInUp">
                <Heart size={13} className="text-[#FC73A2] animate-heartbeat" fill="currentColor" aria-hidden="true" />
                Animal Welfare &amp; Veterinary Access
              </div>

              <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.2em] text-[#77001E] mb-3 animate-fadeInUp">
                FOR HER, <span className="block sm:inline">IN EVERY LIFE WE SAVE.</span>
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#2B1018] leading-[1.12] tracking-tight mb-5 animate-fadeInUp-d1">
                Reliable Care, Protection &amp;{' '}
                <span className="text-[#77001E]">
                  Veterinary Support
                </span>{' '}
                for Every Animal.
              </h1>

              <p className="text-base sm:text-lg text-[#5E3A45] leading-relaxed mb-8 max-w-2xl animate-fadeInUp-d2">
                <strong className="text-[#2B1018]">Pawfie.in</strong> brings together animal protection, clear medical awareness, and verified veterinary guidance — making trustworthy care easier to reach when every moment counts.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 animate-fadeInUp-d3">
                <Link to="/#waitlist">
                  <Button size="lg" className="shadow-lg shadow-[#77001E]/20">
                    <Sparkles size={18} aria-hidden="true" />
                    Join the Waitlist
                    <ArrowRight size={17} aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/medical-awareness">
                  <Button variant="outline" size="lg">
                    <BookOpen size={18} aria-hidden="true" />
                    Explore Medical Awareness
                  </Button>
                </Link>
              </div>

              {/* Honest status strip */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#5E3A45] animate-fadeInUp-d3">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 size={15} className="text-[#77001E]" aria-hidden="true" />
                  Waitlist Open for Early Access
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Lock size={14} className="text-[#FC73A2]" aria-hidden="true" />
                  Vet &amp; Rescue Directories Onboarding Real Data
                </span>
              </div>
            </div>

            {/* Hero Visual — Official Pawfie.in P-frame Inspiration Card (used ONLY here) */}
            <div className="lg:col-span-5 flex justify-center animate-slideInRight">
              <div className="relative w-full max-w-md">
                <div className="rounded-[2.25rem] p-2.5 bg-white/90 shadow-2xl shadow-[#77001E]/20 border border-[#FCAECB]">
                  <img
                    src={inspirationCardImg}
                    alt="Pawfie.in — For Her, In Every Life We Save inspiration card featuring a smiling white dog framed in the white P-frame"
                    className="w-full aspect-square object-cover rounded-[1.75rem] block"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── "For Her" Mission & Purpose ───────────────────────────────────── */}
      <section id="mission" className="py-16 md:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Why Pawfie.in Exists"
                title="Built Out of Love — Dedicated to Protecting Every Life"
                subtitle="When an animal is hurt, sick, or vulnerable, families and rescuers often struggle to find trustworthy guidance in time. Pawfie.in is being created to change that."
              />

              <div className="space-y-4 text-[#5E3A45] leading-relaxed">
                <p>
                  Our tagline — <strong className="text-[#77001E]">FOR HER, IN EVERY LIFE WE SAVE</strong> — carries a deeply personal promise: every rescue alert, every medical awareness article, and every verified veterinary connection we build is guided by empathy, urgency, and honesty.
                </p>
                <p>
                  Instead of rushing out unverified listings or synthetic data, we are launching Pawfie.in responsibly: open educational resources today, an active early-access waitlist, and verified veterinary &amp; rescue directories that unlock as genuine partners are onboarded.
                </p>
              </div>
            </div>

            {/* Right Structured Purpose Grid */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#FFF7FA] border border-[#FAD4E2] p-5 sm:p-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: 'Animal Protection',
                      desc: 'Safe reporting and rescue coordination workflows.',
                    },
                    {
                      title: 'Medical Awareness',
                      desc: 'Accessible first-aid and preventive care guides.',
                    },
                    {
                      title: 'Veterinary Access',
                      desc: 'Verified veterinary support without guesswork.',
                    },
                    {
                      title: 'Community Action',
                      desc: 'Transparent caregiver and NGO collaboration.',
                    },
                  ].map((point) => (
                    <div
                      key={point.title}
                      className="bg-white border border-[#FAD4E2] rounded-2xl p-4 shadow-xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#FCAECB]/45 flex items-center justify-center mb-3">
                        <PawPrint size={17} className="text-[#77001E]" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-bold text-[#2B1018] mb-1">{point.title}</h3>
                      <p className="text-xs text-[#6A4853] leading-relaxed">{point.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Key Platform Offerings ────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#FFF7FA]">
        <Container>
          <SectionHeading
            eyebrow="Key Offerings"
            title="How Pawfie.in Supports Animals & Caregivers"
            subtitle="Clear distinction between educational resources available right now and data-dependent directories opening after verification."
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFERINGS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="bg-white rounded-2xl p-6 border border-[#FAD4E2] hover:border-[#FC73A2]
                             hover:shadow-lg hover:shadow-[#FD88B2]/15 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.accent}`}>
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          item.locked
                            ? 'bg-[#FCAECB]/50 text-[#77001E]'
                            : 'bg-[#77001E] text-white'
                        }`}
                      >
                        {item.locked && <Lock size={10} aria-hidden="true" />}
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-bold text-lg text-[#2B1018] mb-2 group-hover:text-[#77001E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6A4853] leading-relaxed mb-5">
                      {item.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#77001E] group-hover:gap-2.5 transition-all">
                    {item.locked ? 'Preview Locked Module' : 'Explore Resources'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── Temporarily Locked Modules Preview ────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Verification First"
            title="Live Directories Opening Soon"
            subtitle="To protect animals and caregivers from unverified or placeholder information, directory listings remain locked until genuine records are confirmed."
            centered
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Locked Vet Directory Preview */}
            <LockedOverlay
              badge="Coming Soon — Vet Directory"
              title="Verified Veterinary Support"
              description="We are onboarding licensed veterinarians and animal clinics. Sample directory cards are blurred and disabled until verified clinic details are ready."
              ctaLabel="Join Waitlist for Vet Launch"
            >
              <div className="p-6 bg-[#FFF7FA]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {doctors.slice(0, 2).map((doc) => (
                    <DoctorCard key={doc.id} doctor={doc} />
                  ))}
                </div>
              </div>
            </LockedOverlay>

            {/* Locked Adoption / Rescue Listings Preview */}
            <LockedOverlay
              badge="Coming Soon — Adoption & Rescue"
              title="Verified Animal Protection & Adoption"
              description="Real rescue cases and adoptable animals will appear here once vetted with partner shelters and rescuers. Mock listings are locked."
              ctaLabel="Get Notified at Launch"
            >
              <div className="p-6 bg-[#FFF7FA]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {animals.slice(0, 2).map((animal) => (
                    <AnimalCard key={animal.id} animal={animal} />
                  ))}
                </div>
              </div>
            </LockedOverlay>
          </div>
        </Container>
      </section>

      {/* ── Our Credibility & Standards Band ─────────────────────────────── */}
      <section className="py-14 bg-[#77001E] text-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FCAECB] mb-2">
              Our Standard
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Credibility Before Launch Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMITMENTS.map((c) => (
              <div
                key={c.label}
                className="rounded-2xl bg-white/10 border border-white/15 p-6 backdrop-blur-sm"
              >
                <h3 className="font-bold text-lg text-white mb-2">{c.label}</h3>
                <p className="text-sm text-[#FCAECB] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Prominent Waitlist Section ───────────────────────────────────── */}
      <WaitlistSection />
    </div>
  )
}
