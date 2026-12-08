// HealthLibrary.jsx — Educational Health Library synced to Pawfie.in palette.

import { useState } from 'react'
import { Search, BookOpen } from 'lucide-react'
import Container from '../components/common/Container'
import ArticleCard from '../components/cards/ArticleCard'
import { articles, articleCategories } from '../data/articles'

export default function HealthLibrary() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = articles.filter((a) => {
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    const matchCategory = category === 'All' || a.category === category
    return matchSearch && matchCategory
  })

  return (
    <div className="min-h-screen bg-[#FFF7FA]">
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#FCAECB]/40 py-14 border-b border-[#FAD4E2]">
        <Container>
          <div className="flex items-center gap-2.5 mb-3">
            <BookOpen size={20} className="text-[#77001E]" aria-hidden="true" />
            <span className="text-sm font-bold text-[#77001E] uppercase tracking-wide">
              Health Library
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2B1018] mb-3 animate-fadeInUp">
            Health Awareness Articles
          </h1>
          <p className="text-[#6A4853] max-w-xl leading-relaxed animate-fadeInUp-d1">
            General educational content on preventive care, nutrition, and first aid. Not medical or veterinary advice — always consult a qualified professional.
          </p>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9c7883]" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search health articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#FAD4E2] bg-white text-sm text-[#2B1018] focus:outline-none focus:ring-2 focus:ring-[#77001E]"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter articles by category"
              className="px-4 py-2.5 rounded-xl border border-[#FAD4E2] bg-white text-sm text-[#2B1018] focus:outline-none focus:ring-2 focus:ring-[#77001E] min-w-[170px]"
            >
              {articleCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {articleCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer
                  ${
                    category === c
                      ? 'bg-[#77001E] text-white shadow-sm'
                      : 'bg-white text-[#6A4853] border border-[#FAD4E2] hover:border-[#FC73A2] hover:text-[#77001E]'
                  }`}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="text-sm text-[#6A4853] mb-5">
            {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((article, i) => (
                <div
                  key={article.id}
                  className="animate-fadeInUp"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-[#6A4853]">
              <BookOpen size={40} className="mx-auto mb-3 opacity-35 text-[#77001E]" />
              <p className="font-semibold text-[#2B1018]">No articles found.</p>
              <p className="text-sm mt-1">Try a different search term or category.</p>
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}
