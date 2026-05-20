import { motion } from 'framer-motion'
import { FiClock } from 'react-icons/fi'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { services } from '../data/services.js'

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Services() {
  return (
    <section id="services" className="bg-[#070707] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Signature services for sharp daily confidence"
          description="Pilih layanan yang paling cocok untuk potongan bersih, detail rapi, dan finishing yang terasa premium."
        />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-5"
        >
          {services.map((service) => (
            <motion.article
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-lg border border-white/8 bg-[#101010] shadow-[0_22px_70px_rgba(0,0,0,0.26)]"
            >
              {/* Bagian ini yang diubah: menggunakan aspect-ratio agar tidak gepeng */}
              <div className="aspect-[4/3] w-full overflow-hidden">
                <div
                  role="img"
                  aria-label={service.name}
                  // Menambahkan w-full dan menghapus bg-cover di baris bawah ini
                  className="h-full w-full bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundPosition: service.imagePosition,
                    backgroundSize: '300% 200%',
                  }}
                />
              </div>
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold text-white">{service.name}</h3>
                  <span className="rounded-md bg-[#f0b45c]/12 px-3 py-1 text-sm font-bold text-[#f0b45c]">
                    {service.price}
                  </span>
                </div>
                <p className="min-h-20 text-sm leading-7 text-white/58">{service.description}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/44">
                  <FiClock aria-hidden="true" />
                  {service.duration}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}