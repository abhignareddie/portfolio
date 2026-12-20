import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const start = performance.now()
    const duration = 950
    let raf
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = Math.round(eased * 100)
      setPct(next)
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onDone?.()
        }, 160)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050304]"
          aria-hidden="true"
        >
          {/* Signature fiery-orange progress bar across the very top */}
          <div className="h-[5px] w-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-[#ff4500] via-[#ff5722] to-[#ff7b3a] transition-[width] duration-75"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-end justify-between px-8 pb-8 md:px-14 md:pb-12">
            <p className="font-display text-sm font-medium tracking-wide text-zinc-400">
              Cheerla Abhigna Reddy<span className="text-ember">.</span>
            </p>
            <p className="font-display text-7xl font-extrabold leading-none tracking-[-0.05em] text-white sm:text-8xl md:text-[7.5rem]">
              {pct}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
