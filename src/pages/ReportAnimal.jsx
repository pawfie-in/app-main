// ReportAnimal.jsx — Temporarily locked rescue reporting flow preserving AnimalReportForm.

import { PawPrint } from 'lucide-react'
import Container from '../components/common/Container'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'
import AnimalReportForm from '../components/forms/AnimalReportForm'

export default function ReportAnimal() {
  return (
    <div className="py-12 bg-[#FFF7FA] min-h-screen">
      <Container>
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
              <PawPrint size={18} aria-hidden="true" />
              Animal Protection
            </span>
            <ComingSoonBadge label="Coming Soon — Live Dispatch" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#2B1018] mb-2 animate-fadeInUp">
            Report an Animal in Distress
          </h1>
          <p className="text-[#6A4853] mb-8 leading-relaxed animate-fadeInUp-d1">
            Live rescue dispatch requires active regional rescue responders. This intake form is temporarily locked so users are never misled into thinking an emergency report was dispatched before local responder coverage is live.
          </p>

          <LockedOverlay
            badge="Coming Soon — Rescue Intake"
            title="Live Rescue Reporting Launches With Local Responders"
            description="We are onboarding verified rescue teams and veterinary partners before activating live distress reporting. Join the Pawfie.in waitlist if you are a rescuer, volunteer, or supporter."
            ctaLabel="Join the Waitlist"
          >
            <div className="bg-white p-6 md:p-8">
              <AnimalReportForm />
            </div>
          </LockedOverlay>
        </div>
      </Container>
    </div>
  )
}
