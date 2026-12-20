import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, pillars } from '../data'

/**
 * Exact composition matching reference frame step_8_shot_7.png:
 * - Left: tiny orange "Hey, I'm a" + crisp 2-line white display headline
 * - Right: crisp white statement + tiny 2-line subtext
 * - Bottom: borderless 4-column #01 - #04 row across magenta-crimson portrait
 */
export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((x) => (x + 1) % profile.roles.length), 3400)
    return () => clearInterval(t)
  }, [])

  const [topLine, bottomLine] = profile.roles[roleIdx]

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-end px-7 pb-10 pt-24 md:justify-between md:px-14 md:pb-12"
    >
      {/* Mobile-only lower gradient scrim so hero text sits cleanly over blazer below her face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#080205]/95 via-[#080205]/70 to-transparent md:hidden"
      />

      <div className="relative z-10 mx-auto mb-8 mt-auto flex w-full max-w-[1360px] flex-col justify-between gap-6 md:my-auto md:flex-row md:items-center md:gap-10">
        {/* Left: Eyebrow + 2-Line Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:max-w-[440px]"
        >
          <p className="font-display text-sm font-semibold tracking-wide text-ember md:text-[15px]">
            {profile.eyebrow}
          </p>

          <div className="mt-2 min-h-[112px] sm:min-h-[136px] md:min-h-[164px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={roleIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[3.1rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-6xl md:text-[4.65rem] lg:text-[5.2rem]"
              >
                <span className="block whitespace-nowrap">{topLine}</span>
                <span className="block whitespace-nowrap">{bottomLine}</span>
              </motion.h1>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: Crisp Statement matching reference frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="md:max-w-[300px] md:text-right"
        >
          <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-[1.75rem] lg:text-[2rem]">
            Great software should
            <br />
            feel effortless.
          </h2>
          <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-white/80 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-[13px] md:ml-auto">
            {profile.heroRightSub}
          </p>
        </motion.div>
      </div>

      {/* Bottom 4-Column Numbered Row — borderless over magenta-crimson glow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.22 }}
        className="relative z-10 mx-auto w-full max-w-[1360px]"
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4">
          {pillars.map((item) => (
            <div key={item.num} className="flex items-baseline gap-2.5">
              <span className="font-display text-xs font-bold tracking-wider text-ember">
                {item.num}
              </span>
              <span className="text-xs font-medium text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] sm:text-[13px]">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
