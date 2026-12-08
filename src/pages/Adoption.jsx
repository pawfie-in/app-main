// Adoption.jsx — Temporarily locked Adoption Listings preserving underlying components.

import { useState } from 'react'
import { Heart, Search } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import LockedOverlay, { ComingSoonBadge } from '../components/common/LockedOverlay'
import AnimalCard from '../components/cards/AnimalCard'
import { animals, speciesOptions } from '../data/animals'

export default function Adoption() {
  const [search, setSearch] = useState('')
  const [species, setSpecies] = useState('All')

  const filtered = animals.filter((a) => {
    const matchSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.breed.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase())
    const matchSpecies = species === 'All' || a.species === species
    return matchSearch && matchSpecies
  })

  return (
    <div className="py-12 bg-[#FFF7FA] min-h-screen">
      <Container>
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#77001E] uppercase tracking-wide">
            <Heart size={18} aria-hidden="true" />
            Adoption
          </span>
          <ComingSoonBadge label="Coming Soon — Shelter Verification" />
        </div>

        <SectionHeading
          title="Verified Animal Adoption Listings"
          subtitle="Real rescue & adoption profiles will unlock once verified shelter and foster partners are onboarded on Pawfie.in."
        />

        <LockedOverlay
          badge="Coming Soon"
          title="Adoption Listings Opening Soon"
          description="Sample adoption cards are blurred and disabled so no placeholder animals are mistaken for active cases. Join our waitlist to receive early updates when verified rescue partners launch."
          ctaLabel="Join the Waitlist"
        >
          <div className="p-6">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9c7883]" />
                <input
                  type="text"
                  readOnly
                  placeholder="Search by name, breed or location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#FAD4E2] bg-white text-sm"
                />
              </div>
              <select
                disabled
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#FAD4E2] bg-white text-sm min-w-[140px]"
              >
                {speciesOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} />
              ))}
            </div>
          </div>
        </LockedOverlay>
      </Container>
    </div>
  )
}
