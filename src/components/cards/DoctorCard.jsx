// DoctorCard.jsx — Veterinary / clinician preview card aligned to Pawfie.in palette.

import { Link } from 'react-router-dom'
import { MapPin, Star, ArrowRight } from 'lucide-react'

export default function DoctorCard({ doctor }) {
  const { id, name, specialisation, experience, hospital, location, rating, reviews, initials, color } = doctor

  return (
    <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm overflow-hidden
                    hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className="h-1.5 bg-pawfie-gradient" />
      <div className="p-5">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0
                        ${color} group-hover:scale-105 transition-transform duration-200`}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-[#2B1018] leading-snug truncate">{name}</h3>
            <span className="text-xs font-semibold text-[#77001E] bg-[#FCAECB]/50 px-2.5 py-0.5 rounded-full inline-block mt-1">
              {specialisation}
            </span>
          </div>
        </div>
        <div className="space-y-1.5 mb-4 text-sm text-[#6A4853]">
          <p className="truncate">🏥 {hospital}</p>
          <p className="flex items-center gap-1 truncate">
            <MapPin size={13} className="text-[#77001E] shrink-0" /> {location}
          </p>
          <p>🎓 {experience} experience</p>
        </div>
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < Math.floor(rating) ? 'text-[#FC73A2]' : 'text-gray-200'}
                fill="currentColor"
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#2B1018]">{rating}</span>
          <span className="text-xs text-[#6A4853]">({reviews} reviews)</span>
        </div>
        <Link
          to={`/doctor/${id}`}
          className="flex items-center justify-between w-full bg-[#FFF7FA] hover:bg-[#FCAECB]/40
                     rounded-xl px-4 py-2.5 text-sm font-semibold text-[#77001E] transition-colors duration-200 group/btn"
        >
          View Profile
          <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
