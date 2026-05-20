import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { galleryImages } from '../data/gallery.js'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#070707] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Haircut results with clean detail and confident finish"
          description="Referensi gaya modern dengan detail potongan yang bersih, tegas, dan mudah disesuaikan dengan karakter pelanggan."
        />

        <div className="grid auto-rows-[270px] gap-5 md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <Reveal key={item.id} className={item.span || ''} delay={index * 0.05}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group relative h-full overflow-hidden rounded-lg border border-white/8 bg-[#111111]"
              >
                {/* Perubahan: Hapus 'bg-cover' dari className di bawah ini */}
                <div
                  role="img"
                  aria-label={item.title}
                  className="absolute inset-0 bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundPosition: item.imagePosition,
                    backgroundSize: '300% 200%', // Menyesuaikan sprite sheet (3 kolom, 2 baris)
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/14 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f0b45c]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-xl font-black text-white">{item.title}</h3>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}