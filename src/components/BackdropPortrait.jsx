import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data'

/**
 * Fixed full-bleed studio portrait backdrop at z-0 (ABOVE html bg, BELOW z-10 content!)
 * Preserves the exact uploaded portrait with vibrant magenta-left -> crimson-right wash
 * matching the Folioblox reference frames.
 */
export default function BackdropPortrait() {
  const [imgErr, setImgErr] = useState(false)
  const { scrollYProgress } = useScroll()

  const scale = useTransform(scrollYProgress, [0, 0.25, 0.55, 1], [1.0, 1.07, 1.13, 1.08])
  const y = useTransform(scrollYProgress, [0, 0.55, 1], ['0%', '-3%', '-5%'])
  const dimOpacity = useTransform(scrollYProgress, [0, 0.42, 0.62], [0, 0.12, 0.5])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0c0206]">
      {/* Rich magenta-left -> crimson-right ambient studio backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 82% at 14% 62%, rgba(212, 32, 128, 0.92) 0%, rgba(128, 18, 82, 0.55) 45%, transparent 78%), radial-gradient(ellipse 54% 85% at 88% 50%, rgba(230, 34, 46, 0.92) 0%, rgba(140, 18, 28, 0.55) 45%, transparent 78%), #0c0306',
        }}
      />

      {/* User's original portrait — sharp, centered, unchanged facial identity */}
      {!imgErr && (
        <motion.div
          style={{ scale, y }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={profile.photo}
            alt=""
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover object-[50%_18%] brightness-[1.03] contrast-[1.05]"
          />
        </motion.div>
      )}

      {/* Bright studio lighting wash blended ONLY into pure-black left/right studio edges */}
      <div
        className="absolute inset-0 mix-blend-screen opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 46% 74% at 12% 62%, rgba(219, 39, 119, 0.78) 0%, rgba(162, 28, 125, 0.34) 48%, transparent 74%), radial-gradient(ellipse 44% 76% at 90% 48%, rgba(235, 38, 46, 0.82) 0%, rgba(185, 24, 34, 0.34) 48%, transparent 74%)',
        }}
      />

      {/* Seamless bottom magenta-to-crimson floor bounce (no horizontal edge!) */}
      <div
        className="absolute inset-0 mix-blend-screen opacity-50"
        style={{
          background:
            'linear-gradient(95deg, rgba(236, 72, 153, 0.52) 0%, rgba(148, 26, 78, 0.1) 46%, rgba(239, 68, 68, 0.52) 100%)',
          maskImage: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.45) 26%, transparent 56%)',
          WebkitMaskImage: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.45) 26%, transparent 56%)',
        }}
      />

      {/* Subtle top edge for navbar contrast */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#090205]/75 to-transparent" />

      {/* Subtle bottom anchor shadow so #01-#04 row pops crisp */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090205]/70 to-transparent" />

      {/* Progressive slight darkening only as user nears Projects */}
      <motion.div style={{ opacity: dimOpacity }} className="absolute inset-0 bg-[#090204]" />
    </div>
  )
}
