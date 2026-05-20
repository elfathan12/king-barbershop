import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import AnimatedButton from '../components/AnimatedButton.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { barberPackages } from '../data/packages.js'

export default function Packages() {
  return (
    <section id="packages" className="border-y border-white/8 bg-[#0d0d0d] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Packages"
          title="Pilih paket grooming sesuai ritme harian"
          description="Dari quick refresh sampai VIP chair, semuanya siap diarahkan ke form booking."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {barberPackages.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                className={`relative h-full rounded-lg border p-6 ${
                  item.featured
                    ? 'border-[#f0b45c]/65 bg-[#f0b45c]/10 shadow-[0_24px_90px_rgba(240,180,92,0.16)]'
                    : 'border-white/8 bg-[#111111]'
                }`}
              >
                {item.featured && (
                  <span className="absolute right-5 top-5 rounded-md bg-[#f0b45c] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#080808]">
                    {item.badge}
                  </span>
                )}

                <h3 className="text-2xl font-black text-white">{item.name}</h3>
                <p className="mt-4 min-h-14 text-sm leading-7 text-white/56">{item.description}</p>
                <p className="mt-7 text-4xl font-black text-white">{item.price}</p>

                <ul className="mt-7 space-y-4">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-white/68">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#f0b45c]/14 text-[#f0b45c]">
                        <FiCheck size={14} aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <AnimatedButton
                  href="#booking"
                  variant={item.featured ? 'primary' : 'secondary'}
                  className="mt-8 w-full"
                  icon={<FiArrowRight aria-hidden="true" />}
                >
                  Pilih Paket
                </AnimatedButton>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
