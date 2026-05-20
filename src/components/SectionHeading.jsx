import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'mx-auto items-center text-center'

  return (
    <Reveal className={`mb-12 flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#f0b45c]">{eyebrow}</p>
      )}
      <h2 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="max-w-2xl text-base leading-8 text-white/62">{description}</p>}
    </Reveal>
  )
}
