import { motion } from 'framer-motion'
import { FiArrowRight, FiCalendar, FiMapPin, FiStar } from 'react-icons/fi'
import heroImage from '../assets/images/hero-barbershop.png'
import AnimatedButton from '../components/AnimatedButton.jsx'
import Container from '../components/Container.jsx'

const stats = [
  { value: '4.9', label: 'Rating clients', icon: <FiStar /> },
  { value: '12+', label: 'Expert barbers', icon: <FiCalendar /> },
  { value: 'Jakarta', label: 'Prime studio', icon: <FiMapPin /> },
]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100svh-72px)] overflow-hidden pt-20">
      <img
        src={heroImage}
        alt="Interior premium King Barbershop"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/86 to-[#070707]/28" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707]/38" />

      <Container className="relative z-10 flex min-h-[calc(100svh-152px)] items-center py-14">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mb-5 inline-flex rounded-md border border-[#f0b45c]/30 bg-[#f0b45c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#f0b45c]"
          >
            Premium Grooming Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="text-balance text-5xl font-black leading-none text-white sm:text-6xl lg:text-7xl"
          >
            King Barbershop
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg"
          >
            Booking haircut, beard trim, dan premium grooming langsung ke WhatsApp.
            Clean, cepat, dan dibuat untuk pengalaman barbershop profesional masa kini.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <AnimatedButton href="#booking" icon={<FiArrowRight aria-hidden="true" />}>
              Book Now
            </AnimatedButton>
            <AnimatedButton href="#services" variant="secondary">
              Explore Services
            </AnimatedButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3"
          >
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-4 backdrop-blur"
              >
                <span className="mb-3 inline-flex text-[#f0b45c]">{item.icon}</span>
                <p className="text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-sm text-white/48">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
