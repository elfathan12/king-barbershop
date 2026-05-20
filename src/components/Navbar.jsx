import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaCut } from 'react-icons/fa'
import { FiMenu, FiX } from 'react-icons/fi'
import Container from './Container.jsx'

const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'Booking', href: '#booking', id: 'booking' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      {
        rootMargin: '-26% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.65],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#070707]/76 backdrop-blur-xl"
    >
      <Container className="relative flex h-20 items-center justify-between">
        <a href="#home" className="group inline-flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-md border border-[#f0b45c]/40 bg-[#f0b45c]/10 text-[#f0b45c] transition-colors group-hover:bg-[#f0b45c] group-hover:text-[#090909]">
            <FaCut aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block text-sm font-black uppercase tracking-[0.28em] text-white">
              King
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.32em] text-white/48">
              Barbershop
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <motion.a
                key={item.id}
                href={item.href}
                whileHover={{ y: -1 }}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#f0b45c]/12 text-[#f0b45c]'
                    : 'text-white/64 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </motion.a>
            )
          })}
        </nav>

        <a
          href="#booking"
          className="hidden min-h-11 items-center rounded-md bg-white px-4 py-2 text-sm font-bold text-[#090909] transition-colors hover:bg-[#f0b45c] lg:inline-flex"
        >
          Book Now
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-white lg:hidden"
          aria-label="Toggle mobile navigation"
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="glass-panel absolute left-5 right-5 top-[calc(100%+12px)] overflow-hidden rounded-lg p-2 lg:hidden"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#f0b45c]/14 text-[#f0b45c]'
                      : 'text-white/72 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  )
}
