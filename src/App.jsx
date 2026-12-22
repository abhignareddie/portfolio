import { MotionConfig } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { profile } from './data'
import Preloader from './components/Preloader'
import BackdropPortrait from './components/BackdropPortrait'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { TrustBar, AboutShowcase, ExperienceSection } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <div className="grain" aria-hidden="true" />

      {/* z-0 Fixed Portrait Backdrop (now properly visible above transparent body!) */}
      <BackdropPortrait />

      {/* z-10 Foreground Page Stack */}
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <TrustBar />
          <AboutShowcase />
          <ExperienceSection />
          <Projects />
          <Contact />
        </main>

        {/* Exact 4-Column Folioblox Footer w/ Glowing Fiery-Orange Horizon (matches step_23_shot_6.png) */}
        <footer className="footer-bg border-t border-white/10 px-7 pb-10 pt-16 md:px-14 md:pt-20">
          <div className="mx-auto max-w-[1320px]">
            <div className="grid gap-10 md:grid-cols-[1.6fr_0.75fr_0.75fr_1fr]">
              <div>
                <a href="#home" className="font-display text-lg font-bold tracking-tight text-white">
                  {profile.brand}
                  <span className="text-ember">.</span>
                </a>
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60 sm:text-[13px]">
                  Crafting intelligent cloud systems and full-stack applications that scale and connect.
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                  Navigation
                </p>
                <ul className="mt-4 space-y-2.5 text-xs text-white/75">
                  {['Home', 'About', 'Experience', 'Projects'].map((item) => (
                    <li key={item}>
                      <a href={`#${item.toLowerCase()}`} className="transition hover:text-white">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                  Social
                </p>
                <ul className="mt-4 space-y-2.5 text-xs text-white/75">
                  <li>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.resumeUrl}
                      download="Cheerla_Abhigna_Reddy_Resume.pdf"
                      className="transition hover:text-white"
                    >
                      Resume PDF
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition hover:text-white">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                  Direct
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-4 block text-xs font-semibold text-white transition hover:text-ember sm:text-[13px]"
                >
                  {profile.email}
                </a>
                <p className="mt-1.5 text-xs text-white/60">{profile.location}</p>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[11px] text-white/50 sm:flex-row">
              <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
              <a
                href="#home"
                className="inline-flex items-center gap-1.5 font-medium text-white/75 transition hover:text-ember"
              >
                Back to top
                <ArrowUp size={13} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
