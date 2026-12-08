// SymptomExplorer.jsx — Educational Symptom Explorer synced to Pawfie.in palette. NOT a diagnostic tool.

import { useState } from 'react'
import { AlertTriangle, ChevronDown, ChevronUp, Sparkles, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import { symptoms } from '../data/symptoms'

export default function SymptomExplorer() {
  const [selected, setSelected] = useState(null)
  const activeSymptom = symptoms.find((s) => s.id === selected)

  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="flex items-center gap-2.5 mb-3">
            <Search size={20} className="text-[#77001E]" aria-hidden="true" />
            <span className="text-sm font-bold text-[#77001E] uppercase tracking-wide">
              Symptom Explorer
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-3 animate-fadeInUp">
            Explore Health Symptoms
          </h1>
          <p className="text-[#6A4853] max-w-xl leading-relaxed animate-fadeInUp-d1 mb-4">
            Select a symptom below to read general educational information and red-flag guidance.
          </p>
          <div className="flex items-start gap-3 bg-white border border-[#FC73A2] rounded-xl p-4 max-w-xl animate-fadeInUp-d2">
            <AlertTriangle size={18} className="text-[#77001E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#2B1018]">
              <strong>This is NOT a diagnostic tool.</strong> Always consult a qualified veterinarian or healthcare professional for any medical concerns.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Symptom list */}
            <div className="lg:col-span-1">
              <p className="text-sm font-bold text-[#2B1018] mb-3">Select a symptom:</p>
              <div className="flex flex-col gap-2">
                {symptoms.map((s, i) => {
                  const isSelected = selected === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelected((prev) => (prev === s.id ? null : s.id))}
                      aria-expanded={isSelected}
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl border text-left
                                  transition-all duration-200 animate-fadeInUp cursor-pointer
                                  ${
                                    isSelected
                                      ? 'bg-[#77001E] text-white border-[#77001E] shadow-md'
                                      : 'bg-white text-[#2B1018] border-[#FAD4E2] hover:border-[#FC73A2] hover:shadow-sm'
                                  }`}
                      style={{ animationDelay: `${i * 0.05}s` }}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xl">{s.icon}</span>
                        <span className="font-medium text-sm">{s.label}</span>
                      </span>
                      {isSelected ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} className="text-[#9c7883]" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Info panel */}
            <div className="lg:col-span-2">
              {activeSymptom ? (
                <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm p-6 animate-fadeInUp">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-4xl">{activeSymptom.icon}</span>
                    <div>
                      <h2 className="text-xl font-bold text-[#2B1018]">{activeSymptom.label}</h2>
                      <p className="text-xs text-[#6A4853]">Educational information only</p>
                    </div>
                  </div>

                  {[
                    {
                      title: 'Overview',
                      emoji: '📋',
                      content: (
                        <p className="text-sm text-[#2B1018] leading-relaxed">
                          {activeSymptom.info.overview}
                        </p>
                      ),
                    },
                    {
                      title: 'Possible Causes',
                      emoji: '🔎',
                      content: (
                        <ul className="space-y-1.5">
                          {activeSymptom.info.possibleCauses.map((c) => (
                            <li key={c} className="flex items-start gap-2 text-sm text-[#2B1018]">
                              <span className="text-[#77001E] mt-0.5">•</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      ),
                    },
                    {
                      title: 'General Advice',
                      emoji: '💡',
                      content: (
                        <p className="text-sm text-[#2B1018] leading-relaxed">
                          {activeSymptom.info.generalAdvice}
                        </p>
                      ),
                    },
                  ].map((block) => (
                    <div key={block.title} className="mb-5">
                      <h3 className="text-sm font-bold text-[#2B1018] mb-2 flex items-center gap-2">
                        <span>{block.emoji}</span> {block.title}
                      </h3>
                      {block.content}
                    </div>
                  ))}

                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-5">
                    <p className="text-sm font-bold text-red-800 mb-1">⚠ When to Seek Professional Care</p>
                    <p className="text-sm text-red-700 leading-relaxed">
                      {activeSymptom.info.whenToSeeDoctor}
                    </p>
                  </div>

                  <div className="bg-[#FFF7FA] border border-[#FCAECB] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm text-[#77001E] font-medium">
                      Pawfie.in&apos;s verified veterinary directory is opening soon.
                    </p>
                    <Link to="/#waitlist">
                      <Button size="sm">
                        <Sparkles size={14} aria-hidden="true" /> Join Waitlist
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-[#FCAECB] p-12 text-center">
                  <span className="text-5xl block mb-4 animate-float">🐾</span>
                  <p className="font-bold text-[#2B1018] mb-1">Select a symptom</p>
                  <p className="text-sm text-[#6A4853]">
                    Choose any topic on the left to read general educational information.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
