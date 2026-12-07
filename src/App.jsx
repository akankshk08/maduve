import { useCallback, useEffect, useState } from 'react'
import EnvelopeOpening from './components/EnvelopeOpening/EnvelopeOpening.jsx'
import InvitationReveal from './components/InvitationReveal/InvitationReveal.jsx'
import HeroSection from './components/HeroSection/HeroSection.jsx'
import LoveStory from './components/LoveStory/LoveStory.jsx'
import CeremonyDetails from './components/CeremonyDetails/CeremonyDetails.jsx'
import ReceptionDetails from './components/ReceptionDetails/ReceptionDetails.jsx'
import WeddingCountdown from './components/WeddingCountdown/WeddingCountdown.jsx'
import RSVPSection from './components/RSVPSection/RSVPSection.jsx'
import Footer from './components/Footer/Footer.jsx'
import { ScrollTrigger } from './lib/motion.js'
import './styles/event.css'

/**
 * Open envelope → discover invitation → see the couple → their story →
 * ceremony → celebration → countdown → RSVP.
 */
export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('is-locked', !opened)
    if (opened) {
      window.scrollTo(0, 0)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }, [opened])

  const handleOpened = useCallback(() => setOpened(true), [])

  return (
    <>
      {!opened && <EnvelopeOpening onOpened={handleOpened} />}
      <main inert={!opened}>
        <InvitationReveal play={opened} />
        <HeroSection />
        <LoveStory />
        <CeremonyDetails />
        <ReceptionDetails />
        <WeddingCountdown />
        <RSVPSection />
      </main>
      <Footer />
    </>
  )
}
