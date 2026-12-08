// App.jsx — Root component. Defines all routes, intro loader, scroll/hash handling, and wraps pages in Navbar + Footer.

import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import PageLoader from './components/common/PageLoader'

import Home             from './pages/Home'
import AnimalWelfare    from './pages/AnimalWelfare'
import ReportAnimal     from './pages/ReportAnimal'
import Adoption         from './pages/Adoption'
import MedicalAwareness from './pages/MedicalAwareness'
import SymptomExplorer  from './pages/SymptomExplorer'
import HealthLibrary    from './pages/HealthLibrary'
import FindDoctor       from './pages/FindDoctor'
import DoctorDetails    from './pages/DoctorDetails'
import Community        from './pages/Community'
import Volunteer        from './pages/Volunteer'
import Contact          from './pages/Contact'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <PageLoader />
      <ScrollManager />
      <Navbar />

      <main className="min-h-screen">
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/animal-welfare"    element={<AnimalWelfare />} />
          <Route path="/report-animal"     element={<ReportAnimal />} />
          <Route path="/adoption"          element={<Adoption />} />
          <Route path="/medical-awareness" element={<MedicalAwareness />} />
          <Route path="/symptom-explorer"  element={<SymptomExplorer />} />
          <Route path="/health-library"    element={<HealthLibrary />} />
          <Route path="/find-doctor"       element={<FindDoctor />} />
          <Route path="/doctor/:id"        element={<DoctorDetails />} />
          <Route path="/community"         element={<Community />} />
          <Route path="/volunteer"         element={<Volunteer />} />
          <Route path="/contact"           element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}
