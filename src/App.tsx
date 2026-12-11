import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { AccessModal } from './components/AccessModal'
import { ContactCTA } from './components/ContactCTA'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Problem } from './components/Problem'
import { Solution } from './components/Solution'
import { Workflow } from './components/Workflow'
import { PLATFORM_NAME } from './config/site'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  useEffect(() => {
    document.title = `${PLATFORM_NAME} | Techno-Economic Screening`
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[3px] focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-alabaster"
      >
        Skip to content
      </a>
      <Navbar onRequestAccess={openModal} />
      <main id="main">
        <Hero onRequestDemo={openModal} />
        <Problem />
        <Solution />
        <Workflow />
        <Features />
        <About />
        <ContactCTA />
      </main>
      <Footer />
      <AccessModal open={modalOpen} onClose={closeModal} />
    </>
  )
}
