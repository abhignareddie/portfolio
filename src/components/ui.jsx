import { ArrowRight } from 'lucide-react'

/**
 * Signature Folioblox pill button:
 * - variant="white": White pill with fiery-orange circle holding white right arrow (Navbar CTA)
 * - variant="orange": Solid fiery-orange pill with white circle holding orange right arrow (Section CTA)
 * - variant="ghost": Subtle frosted dark pill
 */
export function FolioBtn({ href, onClick, children, variant = 'white', className = '', ...p }) {
  const isWhite = variant === 'white'
  const isOrange = variant === 'orange'

  const pillCls = isWhite
    ? 'bg-white text-black hover:bg-zinc-100 shadow-lg'
    : isOrange
      ? 'bg-gradient-to-r from-[#ff4d1a] to-[#ff6b2b] text-white shadow-ember hover:brightness-110'
      : 'folio-glass text-white hover:border-ember/50 hover:bg-white/10'

  const circleCls = isWhite
    ? 'bg-[#ff5722] text-white'
    : isOrange
      ? 'bg-white text-[#ff5722]'
      : 'bg-white/15 text-white'

  const inner = (
    <>
      <span className="pl-1 font-display text-[13px] font-semibold tracking-tight">{children}</span>
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${circleCls}`}
      >
        <ArrowRight size={14} strokeWidth={2.5} />
      </span>
    </>
  )

  const cls = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-4 pr-1.5 transition-all duration-300 active:scale-[0.98] cursor-pointer ${pillCls} ${className}`

  return href !== undefined ? (
    <a href={href || undefined} className={cls} {...p}>
      {inner}
    </a>
  ) : (
    <button onClick={onClick} className={cls} {...p}>
      {inner}
    </button>
  )
}

export const TagPill = ({ children }) => (
  <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-ember/50 hover:text-white">
    {children}
  </span>
)
