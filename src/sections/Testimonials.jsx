import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { testimonials } from '../data/testimonials.js'

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = testimonials[activeIndex]

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 4200)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="border-y border-white/8 bg-[#0d0d0d] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients come for the cut, stay for the experience"
          description="Cerita pelanggan tentang potongan rapi, pelayanan tenang, dan pengalaman grooming yang terasa premium."
        />

        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="relative min-h-[330px] overflow-hidden rounded-lg border border-white/8 bg-[#111111] p-6 sm:p-9">
              <FaQuoteLeft className="text-3xl text-[#f0b45c]" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.article
                  key={active.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8"
                >
                  <div className="flex gap-1 text-[#f0b45c]">
                    {Array.from({ length: active.rating }).map((_, index) => (
                      <FaStar key={index} aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-7 text-balance text-2xl font-semibold leading-10 text-white sm:text-3xl">
                    "{active.quote}"
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-md bg-[#f0b45c] text-lg font-black text-[#080808]">
                      {active.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white">{active.name}</p>
                      <p className="mt-1 text-sm text-white/46">{active.role}</p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>

              <div className="absolute bottom-6 right-6 flex gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Show testimonial ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      activeIndex === index ? 'w-8 bg-[#f0b45c]' : 'w-2.5 bg-white/24'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
