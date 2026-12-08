// Contact.jsx — Pawfie.in contact & channel status page without invented contact details.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, MapPin, ShieldCheck, Sparkles, Lock } from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'

const CHANNEL_STATUS = [
  {
    icon: Sparkles,
    label: 'Early Access Waitlist',
    value: 'Active Now',
    sub: 'Best way to hear from Pawfie.in at launch',
    live: true,
  },
  {
    icon: Lock,
    label: 'Direct Helpline & Email',
    value: 'Launching Soon',
    sub: 'Official support channels will be published once verified',
    live: false,
  },
  {
    icon: MapPin,
    label: 'Focus Region',
    value: 'India',
    sub: 'Phased city-by-city partner onboarding',
    live: true,
  },
  {
    icon: ShieldCheck,
    label: 'Emergency Note',
    value: 'Seek Local Vet Care',
    sub: 'For urgent animal injuries, contact your nearest local veterinarian',
    live: true,
  },
]

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const inp = 'w-full rounded-lg border border-[#FAD4E2] bg-white px-3 py-2.5 text-sm text-[#2B1018]'

  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
              <MessageCircle size={18} aria-hidden="true" />
              Contact &amp; Updates
            </span>
            <ComingSoonBadge label="Direct Channels Launching Soon" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-3 animate-fadeInUp">
            Connect With Pawfie.in
          </h1>
          <p className="text-[#6A4853] max-w-xl leading-relaxed animate-fadeInUp-d1">
            We do not list placeholder phone numbers or unmonitored addresses. Official support channels are being finalized — join our waitlist to stay connected as we launch.
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Channel status cards */}
            <div className="space-y-4">
              {CHANNEL_STATUS.map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="bg-white rounded-2xl border border-[#FAD4E2] p-5 flex items-start gap-4 hover:shadow-md transition-shadow duration-200 animate-fadeInUp"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        item.live ? 'bg-[#FCAECB]/50 text-[#77001E]' : 'bg-[#FFF7FA] text-[#6A4853]'
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#77001E] uppercase tracking-wide mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-bold text-[#2B1018] text-sm">{item.value}</p>
                      <p className="text-xs text-[#6A4853] mt-0.5 leading-relaxed">{item.sub}</p>
                    </div>
                  </div>
                )
              })}

              <Link to="/#waitlist" className="block">
                <Button size="lg" className="w-full">
                  <Sparkles size={16} aria-hidden="true" /> Join the Waitlist
                </Button>
              </Link>
            </div>

            {/* Locked Contact Form */}
            <div className="lg:col-span-2">
              <LockedOverlay
                badge="Coming Soon — Messaging"
                title="Direct Contact Form Opening at Launch"
                description="To ensure every message reaches an active support desk, the contact form is locked until our backend inbox is connected. Join the Pawfie.in waitlist for early launch access."
                ctaLabel="Go to Waitlist Signup"
              >
                <div className="bg-white p-6 md:p-8">
                  <h2 className="text-lg font-bold text-[#2B1018] mb-5">Send Us a Message</h2>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        readOnly
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className={inp}
                      />
                      <input
                        readOnly
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inp}
                      />
                    </div>
                    <select
                      disabled
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={inp}
                    >
                      <option value="">Select a subject</option>
                    </select>
                    <textarea
                      readOnly
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Write your message here..."
                      className={inp}
                    />
                    <Button type="button" disabled size="lg">
                      Send Message
                    </Button>
                  </form>
                </div>
              </LockedOverlay>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
