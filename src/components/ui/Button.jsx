const variants = {
  primary: 'bg-brand-primary text-white hover:bg-indigo-700',
  secondary: 'bg-brand-accent text-white hover:bg-emerald-600',
  ghost: 'bg-transparent border border-slate-300 text-brand-text hover:bg-slate-100',
  danger: 'bg-brand-danger text-white hover:bg-rose-600'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({ children, variant = 'primary', size = 'md', loading, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
      {children}
    </button>
  )
}
