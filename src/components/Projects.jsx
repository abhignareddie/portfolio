import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, ExternalLink, X, CheckCircle2, Lock } from 'lucide-react'
import { projects } from '../data'
import { FolioBtn, TagPill } from './ui'
import { TaskSchedulerArt, VoiceDetectionArt, HealthcareDashboardArt, CrmHcpArt } from './ProjectArt'

const vectorArt = {
  'task-scheduler': TaskSchedulerArt,
  'voice-detection': VoiceDetectionArt,
  'healthcare-dashboard': HealthcareDashboardArt,
  'crm-hcp': CrmHcpArt,
}

const filters = [
  { id: 'All', label: 'All Works' },
  { id: 'Cloud & AI', label: 'Cloud & AI' },
  { id: 'AI & ML', label: 'AI & ML' },
  { id: 'Systems', label: 'Systems & RL' },
  { id: 'Web Apps', label: 'Web Apps' },
]

const categoryToFilter = {
  'CLOUD & SERVERLESS AI': 'Cloud & AI',
  'AI & COMPUTER VISION': 'AI & ML',
  'RAG & AGENT WORKFLOWS': 'Cloud & AI',
  'RL & AGENTIC SYSTEMS': 'Systems',
  'AUDIO & DEEP LEARNING': 'AI & ML',
  'FULL-STACK & DATA VIZ': 'Web Apps',
}

const topBadgeText = {
  'cloud-ai': 'Serverless AI',
  'ai-drive': 'Computer Vision',
  'ai-sales-copilot': 'RAG & Agents',
  'task-scheduler-openenv': 'OpenEnv · RL',
  'ai-voice-detection': 'Audio ML',
  'healthcare-dashboard': 'React · Charts',
  'ai-crm-hcp-module': 'LangGraph · CRM',
}

function ProjectVisual({ p, className = '' }) {
  const Art = p.art ? vectorArt[p.art] : null
  if (Art) {
    return (
      <div className={`h-full w-full ${className}`}>
        <Art />
      </div>
    )
  }
  return <img src={p.image} alt={p.title} className={`h-full w-full object-cover ${className}`} />
}

function getDemoEntries(p) {
  if (p.demoLinks?.length) return p.demoLinks
  return p.demo ? [{ label: 'Live demo', url: p.demo }] : []
}

function Links({ p }) {
  const entries = [
    ...(p.github ? [['GitHub', p.github, Github]] : []),
    ...getDemoEntries(p).map(({ label, url }) => [label, url, ExternalLink]),
  ]

  if (p.confidential && entries.length === 0) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white/75">
        <Lock size={13} className="text-ember" />
        Confidential internal project built during Amazon AWS internship (no public repository)
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <p className="text-xs text-white/55">
        Public repository &amp; live demo coming soon.
      </p>
    )
  }

  return (
    <div className="flex flex-wrap gap-3">
      {entries.map(([label, url, Icon]) => (
        <FolioBtn
          key={`${label}-${url}`}
          href={url}
          target="_blank"
          rel="noreferrer"
          variant={label === 'GitHub' ? 'ghost' : 'orange'}
        >
          <Icon size={14} className="mr-1 inline" />
          {label}
        </FolioBtn>
      ))}
    </div>
  )
}

/**
 * Matches reference frames step_23_shot_7.png + step_23_shot_5.png:
 * - Warm dark crimson-orange background (.projects-bg)
 * - "• PORTFOLIO SHOWCASE" pill
 * - Bold white "Selected Works &" + glowing orange italic serif "Featured Projects"
 * - Filter pills row with fiery-orange active pill
 * - Clean 2-col dark cards with edge-to-edge top image + top-right glass tag
 */
export default function Projects() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible =
    active === 'All'
      ? projects
      : projects.filter((p) => categoryToFilter[p.category] === active)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="projects" className="projects-bg relative px-7 py-24 md:px-14 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        {/* Exact Header from step_23_shot_7.png */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <span className="folio-pill-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            PORTFOLIO SHOWCASE
          </span>

          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-[4.1rem]">
            Selected Works &amp;
            <span className="block font-serif text-[1.1em] font-normal italic tracking-normal text-[#ff6a2b]">
              Featured Projects
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 md:text-[15px]">
            A curated collection of serverless AWS architectures, explainable AI applications,
            RAG copilot workflows, and full-stack software built from idea to deployment.
          </p>

          {/* Filter Pills Row matching step_23_shot_7.png */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {filters.map((f) => {
              const count =
                f.id === 'All'
                  ? projects.length
                  : projects.filter((p) => categoryToFilter[p.category] === f.id).length
              const isAct = active === f.id
              return (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-250 ${
                    isAct
                      ? 'bg-gradient-to-r from-[#ff4d1a] to-[#ff6b2b] text-white shadow-ember'
                      : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-ember/50 hover:text-white'
                  }`}
                >
                  {f.label} ({count})
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Clean 2-Column Reference Grid (matches step_23_shot_5.png) */}
        <motion.div layout className="mt-14 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, idx) => {
              const spanWide = active === 'All' && idx === 0
              return (
                <motion.article
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: Math.min(idx, 3) * 0.05 }}
                  onClick={() => setSelected(p)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(p)}
                  className={`folio-card group cursor-pointer overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-ember ${
                    spanWide ? 'md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr]' : ''
                  }`}
                >
                  {/* Edge-to-Edge Artwork Banner with Top-Right Glass Pill (matches step_23_shot_5.png) */}
                  <div
                    className={`relative overflow-hidden bg-[#140a0c] ${
                      spanWide ? 'aspect-[16/10] md:aspect-auto md:min-h-[340px]' : 'aspect-[16/10] w-full'
                    }`}
                  >
                    <ProjectVisual p={p} className="transition duration-700 ease-out group-hover:scale-105" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                      {topBadgeText[p.id] || 'Project'}
                    </span>
                  </div>

                  {/* Clean Card Bottom Padding */}
                  <div className={`flex flex-col justify-center p-6 md:p-7 ${spanWide ? 'md:p-9' : ''}`}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ember">
                        {p.category}
                      </span>
                      <span className="text-[11px] font-medium text-white/50">{p.year}</span>
                    </div>
                    <h3
                      className={`mt-2 font-display font-bold tracking-tight text-white transition group-hover:text-flame ${
                        spanWide ? 'text-2xl md:text-3xl' : 'text-xl md:text-[1.4rem]'
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                      {p.short}
                    </p>
                    {(p.github || getDemoEntries(p).length > 0) && (
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white/85 transition hover:border-ember/60 hover:text-white"
                          >
                            <Github size={13} />
                            GitHub
                          </a>
                        )}
                        {getDemoEntries(p).map(({ label, url }) => (
                          <a
                            key={`${label}-${url}`}
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff4d1a] to-[#ff6b2b] px-3.5 py-1.5 text-xs font-semibold text-white shadow-ember transition hover:brightness-110"
                          >
                            <ExternalLink size={13} />
                            {label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12080a] shadow-2xl"
            >
              <button
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition hover:bg-ember"
              >
                <X size={18} />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <ProjectVisual p={selected} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12080a] via-transparent to-transparent" />
              </div>

              <div className="p-7 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ember">
                    {selected.category}
                  </span>
                  <span className="text-xs text-white/50">{selected.year}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
                  {selected.long}
                </p>

                <ul className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-ember" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.stack.map((s) => (
                    <TagPill key={s}>{s}</TagPill>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <Links p={selected} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
