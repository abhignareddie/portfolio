import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data'
import { FolioBtn } from './ui'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080304]/95 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6 md:px-10"
      >
        {/* Left Wordmark */}
        <a
          href="#home"
          className="whitespace-nowrap font-display text-base font-bold tracking-tight text-white transition hover:opacity-85 sm:text-lg"
        >
          {profile.brand}
          <span className="text-ember">.</span>
        </a>

        {/* Center Minimal Links */}
        <ul className="hidden items-center gap-8 text-[13px] font-medium text-white/85 md:flex">
          {nav.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-white"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Signature White Pill Button w/ Orange Arrow */}
        <div className="hidden md:block">
          <FolioBtn href="#contact" variant="white">
            Get in touch
          </FolioBtn>
        </div>

        {/* Mobile Toggle */}
        <button
          className="rounded-full p-2 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-white/10 bg-[#0d0508]/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="block py-1 font-display text-base font-medium text-white/90 hover:text-ember"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <FolioBtn href="#contact" variant="orange" onClick={() => setOpen(false)}>
                Get in touch
              </FolioBtn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
