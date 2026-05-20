# King Barbershop Booking System

Website barbershop modern berbasis React, Vite, Tailwind CSS, Framer Motion, dan React Icons. Project ini tidak memakai database, backend, Firebase, atau API eksternal. Form booking mengirim data langsung ke WhatsApp melalui URL `wa.me`.

## Struktur Folder

```text
KING BARBERSHOP/
  public/
    favicon.svg
    icons.svg
  src/
    assets/
      images/
        hero-barbershop.png
        haircut-gallery-sprite.png
    components/
      AnimatedButton.jsx
      Container.jsx
      Footer.jsx
      Navbar.jsx
      Reveal.jsx
      ScrollProgress.jsx
      SectionHeading.jsx
    data/
      gallery.js
      packages.js
      services.js
      testimonials.js
    pages/
      Home.jsx
    sections/
      Booking.jsx
      Contact.jsx
      Gallery.jsx
      Hero.jsx
      Packages.jsx
      Services.jsx
      Testimonials.jsx
    App.jsx
    index.css
    main.jsx
  .gitignore
  index.html
  package.json
  vite.config.js
```

## Source Code Utama

- `src/App.jsx`: layout root website.
- `src/pages/Home.jsx`: menyusun semua section.
- `src/components/Navbar.jsx`: navbar responsive, active section, dan mobile menu.
- `src/components/ScrollProgress.jsx`: progress bar scroll dengan Framer Motion.
- `src/sections/Hero.jsx`: hero section dengan background barbershop.
- `src/sections/Services.jsx`: card layanan dengan hover animation.
- `src/sections/Packages.jsx`: card paket Basic, Premium, dan VIP.
- `src/sections/Booking.jsx`: form booking yang mengirim pesan ke WhatsApp dummy `6281234567890`.
- `src/sections/Gallery.jsx`: gallery haircut responsive.
- `src/sections/Testimonials.jsx`: testimonial slider/fade.
- `src/sections/Contact.jsx`: alamat, jam buka, dan kontak.
- `src/data/*.js`: semua data dummy terpisah agar scalable.
- `src/index.css`: konfigurasi Tailwind import, global style, field style, dan smooth scrolling.

## Install Dependency

```bash
npm install
```

Dependency utama yang dipakai:

```bash
npm install tailwindcss @tailwindcss/vite framer-motion react-icons react react-dom
npm install -D @vitejs/plugin-react
```

## Menjalankan Project

```bash
npm run dev
```

Buka URL yang muncul di terminal, biasanya:

```text
http://localhost:5173/
```

## Build Production

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

## Deploy ke GitHub

```bash
git init
git add .
git commit -m "Initial King Barbershop website"
git branch -M main
git remote add origin https://github.com/USERNAME/king-barbershop.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda.

## Deploy ke Netlify

Cara paling mudah:

1. Push project ke GitHub.
2. Masuk ke Netlify.
3. Pilih `Add new site` lalu `Import an existing project`.
4. Pilih repository GitHub.
5. Set build command: `npm run build`.
6. Set publish directory: `dist`.
7. Deploy.

Dengan Netlify CLI:

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --build
netlify deploy --prod --build
```

## Penamaan File Gambar

File gambar yang dipakai project:

```text
src/assets/images/hero-barbershop.png
src/assets/images/haircut-gallery-sprite.png
```

`haircut-gallery-sprite.png` berisi 6 panel haircut dalam grid 3x2 dan dipakai oleh section layanan serta gallery. Jika ingin mengganti dengan file terpisah, nama yang disarankan:

```text
service-haircut.jpg
service-beard-trim.jpg
service-hair-coloring.jpg
service-premium-package.jpg
service-kids-haircut.jpg
gallery-low-fade.jpg
gallery-textured-crop.jpg
gallery-classic-side-part.jpg
gallery-mid-fade.jpg
gallery-modern-quiff.jpg
gallery-buzz-fade.jpg
```
