import { useMemo, useState } from 'react'
import { FiArrowRight, FiCalendar, FiMessageCircle } from 'react-icons/fi'
import AnimatedButton from '../components/AnimatedButton.jsx'
import Container from '../components/Container.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { barberPackages } from '../data/packages.js'
import { services } from '../data/services.js'

// Nomor WhatsApp diperbaiki (tanpa karakter tersembunyi, gunakan format 62)
const barberWhatsapp = '6282188061152'

export default function Booking() {
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    service: services[0]?.name || '',
    package: barberPackages[1]?.name || '',
    date: '',
    time: '',
    notes: '',
  })

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const message = `Halo, saya ingin booking barbershop.

Nama: ${form.name}
Nomor WhatsApp: ${form.whatsapp}
Layanan: ${form.service}
Paket: ${form.package}
Tanggal: ${form.date}
Jam: ${form.time}
Catatan: ${form.notes || '-'}`

    const whatsappUrl = `https://wa.me/${barberWhatsapp}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="booking" className="bg-[#070707] py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Booking"
          title="Reserve your chair in less than a minute"
          description="Isi form, tekan tombol booking, lalu pesan otomatis terbuka di WhatsApp."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.2fr] lg:items-start">
          <Reveal className="glass-panel rounded-lg p-6">
            <span className="grid h-12 w-12 place-items-center rounded-md bg-[#f0b45c]/12 text-[#f0b45c]">
              <FiCalendar size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-black text-white">Booking via WhatsApp</h3>
            <p className="mt-4 text-sm leading-7 text-white/58">
              Pilih layanan, tentukan waktu, lalu kirim detail reservasi langsung ke WhatsApp
              studio untuk konfirmasi jadwal.
            </p>
            <div className="mt-7 rounded-lg border border-white/8 bg-black/28 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f0b45c]">
                WhatsApp Kami
              </p>
              <p className="mt-3 text-xl font-black text-white">+62 821 8806 1152</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="glass-panel rounded-lg p-5 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">Nama</span>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    className="field"
                    placeholder="Nama lengkap"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">
                    Nomor WhatsApp
                  </span>
                  <input
                    required
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={updateField}
                    className="field"
                    placeholder="08xxxxxxxxxx"
                    inputMode="tel"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">
                    Pilih layanan
                  </span>
                  <select required name="service" value={form.service} onChange={updateField} className="field text-black">
                    {services.map((service) => (
                      <option key={service.id}>{service.name}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">
                    Pilih paket
                  </span>
                  <select required name="package" value={form.package} onChange={updateField} className="field text-black">
                    {barberPackages.map((item) => (
                      <option key={item.id}>{item.name}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">
                    Tanggal booking
                  </span>
                  <input
                    required
                    type="date"
                    min={today}
                    name="date"
                    value={form.date}
                    onChange={updateField}
                    className="field"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-white/70">
                    Jam booking
                  </span>
                  <input
                    required
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={updateField}
                    className="field"
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-semibold text-white/70">
                  Catatan tambahan
                </span>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={updateField}
                  className="field min-h-32 resize-y"
                  placeholder="Contoh: ingin low fade, datang jam istirahat, atau request barber tertentu."
                />
              </label>

              <AnimatedButton
                type="submit"
                className="mt-6 w-full"
                icon={<FiArrowRight aria-hidden="true" />}
              >
                Booking via WhatsApp
              </AnimatedButton>

              <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-white/42">
                <FiMessageCircle aria-hidden="true" />
                Konfirmasi dikirim ke WhatsApp barbershop.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}