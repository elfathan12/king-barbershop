import { FaCut, FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import Container from './Container.jsx'

const socialLinks = [
  { label: 'Instagram', href: '#home', icon: <FaInstagram /> },
  { label: 'Facebook', href: '#home', icon: <FaFacebookF /> },
  { label: 'TikTok', href: '#home', icon: <FaTiktok /> },
  { label: 'WhatsApp', href: 'https://wa.me/6281234567890', icon: <FaWhatsapp /> },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#060606] py-10">
      <Container className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr] md:items-start">
        <div>
          <div className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-[#f0b45c] text-[#090909]">
              <FaCut aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-white">King</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/48">
                Barbershop
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/56">
            Premium grooming studio dengan booking WhatsApp cepat, desain modern, dan
            pengalaman potong rambut yang rapi dari awal sampai akhir.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f0b45c]">
            Visit
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/58">
            Jl. Panglima Sudirman No. 26
            <br />
            Jakarta Selatan, Indonesia
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f0b45c]">
            Hours
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/58">
            Mon - Fri: 10.00 - 21.00
            <br />
            Sat - Sun: 09.00 - 22.00
          </p>
          <div className="mt-5 flex gap-2">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-[#f0b45c]/50 hover:bg-[#f0b45c]/12 hover:text-[#f0b45c]"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </Container>
      <Container className="mt-10 border-t border-white/8 pt-6 text-sm text-white/38">
        <p>(c) 2026 King Barbershop. All rights reserved.</p>
      </Container>
    </footer>
  )
}
