import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-[#f0b45c] text-[#0b0b0b] shadow-[0_18px_45px_rgba(240,180,92,0.22)] hover:bg-[#ffc878]',
  secondary:
    'border border-white/12 bg-white/[0.04] text-white hover:border-[#f0b45c]/70 hover:bg-[#f0b45c]/10',
  ghost: 'text-white hover:bg-white/[0.06]',
}

export default function AnimatedButton({
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  icon,
  children,
  ...props
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...props}
      >
        {children}
        {icon}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...props}
    >
      {children}
      {icon}
    </motion.button>
  )
}
