import Booking from '../sections/Booking.jsx'
import Contact from '../sections/Contact.jsx'
import Gallery from '../sections/Gallery.jsx'
import Hero from '../sections/Hero.jsx'
import Packages from '../sections/Packages.jsx'
import Services from '../sections/Services.jsx'
import Testimonials from '../sections/Testimonials.jsx'

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Packages />
      <Gallery />
      <Testimonials />
      <Booking />
      <Contact />
    </main>
  )
}
