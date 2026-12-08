// AnimalCard.jsx — Animal adoption preview card aligned to Pawfie.in palette.

import { MapPin, Tag, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'

const SPECIES_EMOJI = { Dog: '🐶', Cat: '🐱', Rabbit: '🐰', Bird: '🐦', default: '🐾' }
const SPECIES_BG = {
  Dog: 'from-[#FCAECB]/55 to-[#FFF0F5]',
  Cat: 'from-[#FD88B2]/30 to-[#FFF0F5]',
  Rabbit: 'from-[#FFF0F5] to-[#FCAECB]/50',
  Bird: 'from-[#FFF7FA] to-[#FCAECB]/45',
  default: 'from-[#FFF7FA] to-[#FCAECB]/45',
}

export default function AnimalCard({ animal }) {
  const { name, species, breed, age, gender, location, description, tags, status } = animal
  const emoji = SPECIES_EMOJI[species] || SPECIES_EMOJI.default
  const bg = SPECIES_BG[species] || SPECIES_BG.default

  return (
    <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm overflow-hidden
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className={`h-40 bg-gradient-to-br ${bg} flex items-center justify-center relative overflow-hidden`}>
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300 select-none">
          {emoji}
        </span>
        <span className="absolute top-3 right-3 text-xs bg-white/90 backdrop-blur-sm text-[#77001E]
                         font-semibold px-2.5 py-1 rounded-full border border-[#FAD4E2]">
          {status}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-[#2B1018] text-lg">{name}</h3>
          <Heart size={18} className="text-[#FC73A2] shrink-0 mt-0.5" />
        </div>
        <p className="text-sm text-[#6A4853] mb-1">
          {species} · {breed} · {age} · {gender}
        </p>
        <p className="text-xs text-[#6A4853] flex items-center gap-1 mb-3">
          <MapPin size={12} className="text-[#77001E]" /> {location}
        </p>
        <p className="text-sm text-[#5E3A45] leading-relaxed mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-[#FFF7FA] text-[#77001E] border border-[#FAD4E2] px-2 py-0.5 rounded-full flex items-center gap-1"
            >
              <Tag size={10} /> {tag}
            </span>
          ))}
        </div>
        <Link to={`/adoption?id=${animal.id}`}>
          <Button variant="outline-pink" size="sm" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  )
}
