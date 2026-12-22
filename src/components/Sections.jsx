import { motion } from 'framer-motion'
import {
  Cloud,
  GraduationCap,
  Trophy,
  Sparkles,
  Award,
  Layers,
  Code2,
  Cpu,
  ShieldCheck,
  BrainCircuit,
  Download,
} from 'lucide-react'
import {
  profile,
  trustItems,
  showcaseCards,
  workflow,
  experience,
  skills,
  education,
  certs,
} from '../data'
import { FolioBtn, TagPill } from './ui'
import { CloudArt, FullStackArt, AiArt } from './IdentityArt'

const trustIcons = { Cloud, GraduationCap, Trophy, Sparkles }
const stepIcons = [Layers, Code2, Cpu, ShieldCheck]
const identityIcons = { Cloud, Layers, BrainCircuit }
const identityArt = { cloud: CloudArt, fullstack: FullStackArt, ai: AiArt }

/** Section 2: Frosted Glass Trust Bar over portrait (matches step_8_shot_10.png) */
export function TrustBar() {
  return (
    <section className="relative px-7 py-10 md:px-14 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="folio-glass mx-auto flex max-w-[1260px] flex-col items-start justify-between gap-6 rounded-2xl px-7 py-6 shadow-glass md:flex-row md:items-center md:px-10 md:py-7"
      >
        <p className="font-display text-xs font-medium leading-snug text-white/75 sm:text-[13px]">
          Credentials &amp; Brands I&apos;ve
          <br className="hidden md:block" /> Worked With
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:gap-x-12">
          {trustItems.map((item) => {
            const Icon = trustIcons[item.icon] || Sparkles
            return (
              <div
                key={item.label}
                className="flex items-center gap-2 text-white transition hover:text-ember"
              >
                <Icon size={17} strokeWidth={2} />
                <span className="font-display text-sm font-bold tracking-tight md:text-[15px]">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}

/** Section 3: "Behind the Code" + 3 Clean Rounded Visual Cards fitting neatly in viewport (matches step_8_shot_12.png) */
export function AboutShowcase() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col justify-center px-7 py-16 md:px-14 md:py-20">
      <div className="mx-auto w-full max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div>
            <p className="font-display text-xs font-bold tracking-wide text-[#ff6a2b] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] md:text-sm">
              {profile.aboutEyebrow}
            </p>
            <h2 className="mt-2 whitespace-pre-line font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] sm:text-5xl md:text-[3.4rem]">
              {profile.aboutHeadline}
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:pl-14 lg:pt-4">
            <div>
              <p className="font-display text-base font-semibold leading-snug text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] md:text-lg">
                {profile.aboutRight}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-[13px]">
                {profile.aboutBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="whitespace-pre-line text-xs font-medium text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {profile.aboutCtaText}
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.resumeUrl}
                  download="Cheerla_Abhigna_Reddy_Resume.pdf"
                  title="Place resume.pdf in portfolio/public/"
                  className="folio-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-white transition hover:border-ember/60 hover:text-ember"
                >
                  <Download size={13} />
                  Resume
                </a>
                <FolioBtn href="#contact" variant="orange">
                  Get in touch
                </FolioBtn>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 Equal-Height Professional Identity Cards */}
        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
          {showcaseCards.map((card, idx) => {
            const Icon = identityIcons[card.icon] || Cloud
            const Art = identityArt[card.art] || CloudArt
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/12 bg-[#0e0709]/95 shadow-glass backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/45"
              >
                {/* Meaningful Technical Architecture Illustration */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#0b0507]">
                  <div className="h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]">
                    <Art />
                  </div>
                  <div className="absolute left-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-black/55 text-white backdrop-blur-md transition duration-300 group-hover:border-ember/50 group-hover:text-[#ff6a2b]">
                    <Icon size={15} strokeWidth={2} />
                  </div>
                  <span className="absolute right-4 top-4 font-display text-[11px] font-bold tracking-wider text-white/45">
                    {card.num}
                  </span>
                </div>

                {/* Concise Identity Content */}
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white transition group-hover:text-[#ff6a2b]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                      {card.desc}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-3.5 text-[11px] font-medium tracking-wide text-white/60">
                    {card.stack}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/**
 * Section 4: Workflow Plan + Staggered Floating Pills + 3-Column Glass Cards
 * Matches step_8_shot_4.png, step_23_shot_2.png, and step_23_shot_3.png!
 */
export function WorkflowSection() {
  return (
    <div id="workflow">
      {/* 4A. WORKFLOW PLAN Editorial Band (matches step_8_shot_4.png) */}
      <section className="relative flex min-h-[78vh] items-end px-7 pb-16 pt-24 md:px-14 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="mx-auto grid w-full max-w-[1320px] items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <div>
            <span className="folio-pill-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              WORKFLOW PLAN
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.5)] sm:text-5xl md:text-[3.6rem]">
              A focused <span className="font-serif text-[1.14em] font-normal italic">engineering</span>
              <br />
              workflow from idea
              <br />
              to live deployment.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)] lg:pb-2">
            {workflow.description}
          </p>
        </motion.div>
      </section>

      {/* 4B. Staggered Diagonal Workflow Pills over portrait (matches step_23_shot_2.png) */}
      <section className="relative flex min-h-[72vh] flex-col justify-between px-7 py-16 md:px-14 md:py-20">
        <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-5 pt-4">
          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx] || Layers
            const offsets = [
              'md:ml-[8%]',
              'md:ml-[28%]',
              'md:ml-[46%]',
              'md:ml-[64%]',
            ]
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`folio-pill-glass inline-flex w-fit items-center gap-3.5 rounded-full py-2.5 pl-4 pr-3 ${offsets[idx]}`}
              >
                <Icon size={16} className="text-white/90" />
                <span className="font-display text-sm font-semibold text-white whitespace-nowrap">
                  {step.title}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/75">
                  Step {step.num}
                </span>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-14 flex w-full max-w-[1260px] items-start gap-3"
        >
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ember" />
          <p className="max-w-md text-sm leading-relaxed text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            A structured engineering process turning complex cloud, backend, and AI problems into reliable, responsive software products.
          </p>
        </motion.div>
      </section>

      {/* 4C. 3-Column Glass Cards over portrait (matches step_23_shot_3.png) */}
      <section className="relative flex min-h-screen flex-col justify-center px-7 py-16 md:px-14 md:py-16">
        <div className="mx-auto w-full max-w-[1320px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            <span className="folio-pill-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              EXPERIENCE &amp; ARSENAL
            </span>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.55)] sm:text-4xl md:text-[2.6rem]">
              Built on scalable cloud,
              <br />
              clean backend engineering, and
              <br />
              intelligent AI workflows.
            </h2>
          </motion.div>

          {/* 3 Equal Side-by-Side Frosted Glass Cards (exact step_23_shot_3.png layout) */}
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {/* Card 1: Amazon AWS Experience */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="folio-glass flex flex-col justify-between rounded-2xl p-5 shadow-glass"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {experience.role}
                    </h3>
                    <p className="text-xs font-medium text-ember">
                      {experience.company} · {experience.place}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium text-white/60 whitespace-nowrap">
                    Jun–Jul 2025
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/80">
                  {experience.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {['Lambda', 'API Gateway', 'Bedrock', 'RDS', 'Cognito', 'IAM'].map((t) => (
                  <TagPill key={t}>{t}</TagPill>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Technical Skills */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="folio-glass flex flex-col justify-between rounded-2xl p-5 shadow-glass"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-white">Technical Skills</h3>
                  <span className="text-[11px] font-medium text-white/60">6 Domains</span>
                </div>
                <div className="mt-3 space-y-2">
                  {Object.entries(skills).map(([cat, list]) => (
                    <div key={cat}>
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ember">
                        {cat}
                      </p>
                      <p className="text-[11.5px] leading-snug text-white/85">
                        {list.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/65">
                <span>PRIMARY STACK</span>
                <span className="font-semibold text-white">Java · React · AWS</span>
              </div>
            </motion.div>

            {/* Card 3: Education & Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="folio-glass flex flex-col justify-between rounded-2xl p-5 shadow-glass"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-white">Education &amp; Wins</h3>
                  <span className="text-[11px] font-medium text-white/60">2023–2027</span>
                </div>

                {education.map((edu) => (
                  <div key={edu.school} className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="font-display text-xs font-bold text-white">{edu.degree}</p>
                    <p className="mt-0.5 text-[11px] text-white/75">{edu.school}</p>
                    <p className="mt-1.5 text-[11px] font-semibold text-ember">{edu.note}</p>
                  </div>
                ))}

                <div className="mt-4 space-y-2.5">
                  {certs.map((c) => {
                    const Icon = c.i === 'Trophy' ? Trophy : Award
                    return (
                      <div key={c.t} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            c.highlight ? 'bg-ember/25 text-ember' : 'bg-white/10 text-white/85'
                          }`}
                        >
                          <Icon size={14} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">{c.t}</p>
                          <p className="text-[10px] text-white/60">{c.o}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-white/65">
                <span>LOCATION</span>
                <span className="font-semibold text-white">{profile.location}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
