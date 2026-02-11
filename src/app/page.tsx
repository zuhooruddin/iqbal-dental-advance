import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ServiceHighlights from '@/components/ServiceHighlights'
import MeetOurDentists from '@/components/MeetOurDentists'
import OurServices from '@/components/OurServices'
import Testimonials from '@/components/Testimonials'
import AppointmentCTA from '@/components/AppointmentCTA'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import LiveChat from '@/components/LiveChat'
import { Toaster } from '@/components/ui/sonner'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ServiceHighlights />
      <MeetOurDentists />
      <OurServices />
      <Testimonials />
      <AppointmentCTA />
      <ContactSection />
      <Footer />
      <LiveChat />
      <Toaster />
    </main>
  )
}
