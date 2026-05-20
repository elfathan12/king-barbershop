import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi'
import AnimatedButton from '../components/AnimatedButton.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const contactItems = [
  {
    title: 'Address',
    value: 'Jl. Panglima Sudirman No. 26, Jakarta Selatan',
    icon: <FiMapPin aria-hidden="true" />,
  },
  {
    title: 'Open Hours',
    value: 'Mon - Fri 10.00 - 21.00, Sat - Sun 09.00 - 22.00',
    icon: <FiClock aria-hidden="true" />,
  },
  {
    title: 'WhatsApp',
    value: '+62 821 8806 1152',
    icon: <FiPhone aria-hidden="true" />,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-[#070707] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Find us, book faster, arrive sharper"
          description="Kunjungi studio, cek jam buka, atau hubungi tim untuk jadwal grooming berikutnya."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {contactItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="h-full rounded-lg border border-white/8 bg-[#111111] p-6">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-[#f0b45c]/12 text-[#f0b45c]">
                  {item.icon}
                </span>
                <h3 className="mt-6 text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{item.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 rounded-lg border border-[#f0b45c]/22 bg-[#f0b45c]/8 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h3 className="text-2xl font-black text-white">Ready for your next cut?</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/58">
              Pilih jadwal terbaik dan biarkan tim menyiapkan kursi untuk appointment berikutnya.
            </p>
          </div>
          <AnimatedButton href="#booking" className="mt-5 sm:mt-0">
            Book Now
          </AnimatedButton>
        </Reveal>
      </Container>
    </section>
  )
}
