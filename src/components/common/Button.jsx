// Button.jsx — Reusable button aligned to the Pawfie.in palette.

const variants = {
  primary:   'bg-[#77001E] text-white hover:bg-[#5A0016] shadow-sm shadow-[#77001E]/20',
  secondary: 'bg-[#FC73A2] text-white hover:bg-[#e85d8e] shadow-sm shadow-[#FC73A2]/25',
  soft:      'bg-[#FCAECB] text-[#77001E] hover:bg-[#FD88B2] font-semibold',
  outline:   'border-2 border-[#77001E] text-[#77001E] bg-white hover:bg-[#FFF0F5]',
  'outline-pink': 'border border-[#FD88B2] text-[#77001E] bg-white hover:bg-[#FFF0F5]',
  ghost:     'text-[#77001E] hover:bg-[#FFF0F5]',
  white:     'bg-white text-[#77001E] hover:bg-[#FFF7FA] shadow-md',
  danger:    'bg-red-600 text-white hover:bg-red-700',
}

const sizes = {
  sm: 'px-3.5 py-2 text-xs sm:text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        transition-all duration-200 cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-[#77001E] focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
