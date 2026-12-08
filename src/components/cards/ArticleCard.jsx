// ArticleCard.jsx — Health awareness article card aligned to Pawfie.in palette.

import { Clock, Tag, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function ArticleCard({ article }) {
  const [expanded, setExpanded] = useState(false)
  const { title, category, readTime, summary, content, tags } = article

  return (
    <div className="bg-white rounded-2xl border border-[#FAD4E2] shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
      <div>
        <div className="h-1.5 bg-pawfie-gradient" />
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#77001E] bg-[#FCAECB]/50 px-2.5 py-1 rounded-full">
              {category}
            </span>
            <span className="text-xs text-[#6A4853] flex items-center gap-1">
              <Clock size={11} /> {readTime}
            </span>
          </div>
          <h3 className="font-bold text-[#2B1018] mb-2 leading-snug">{title}</h3>
          <p className="text-sm text-[#6A4853] leading-relaxed mb-4">{summary}</p>
          {expanded && (
            <div className="mt-3 mb-4 text-sm text-[#2B1018] leading-relaxed whitespace-pre-line bg-[#FFF7FA] rounded-xl p-4 border border-[#FAD4E2]">
              {content}
              <p className="mt-4 text-xs text-[#6A4853] italic">
                ⚠ General educational information only. Not medical or veterinary advice. Always consult a qualified professional.
              </p>
            </div>
          )}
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
        </div>
      </div>
      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="text-sm font-semibold text-[#77001E] flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
        >
          {expanded ? 'Show less' : 'Read article'}{' '}
          <ArrowRight size={14} className={expanded ? 'rotate-90 transition-transform' : 'transition-transform'} />
        </button>
      </div>
    </div>
  )
}
