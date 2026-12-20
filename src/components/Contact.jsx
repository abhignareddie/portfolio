import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { profile } from '../data'
import { FolioBtn } from './ui'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT
const inputCls =
  'w-full rounded-xl border border-white/12 bg-black/35 px-4 py-3 text-sm text-white placeholder-white/40 transition focus:border-ember focus:bg-black/55 focus:outline-none'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const d = Object.fromEntries(new FormData(form))
    if (!endpoint) {
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        d.subject
      )}&body=${encodeURIComponent(`${d.message}\n\nFrom: ${d.name} (${d.email})`)}`
      return
    }
    setStatus('sending')
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(d),
      })
      if (!r.ok) throw new Error('Failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-[#0c0505] px-7 pb-16 pt-20 md:px-14 md:pb-20 md:pt-24"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="folio-glass grid gap-10 rounded-3xl p-7 md:p-10 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ember">
                Let&apos;s Connect
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl md:text-[2.8rem]">
                Let&apos;s build something{' '}
                <span className="font-serif font-normal italic text-[#ff6a2b]">meaningful</span> together.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                Open to software engineering internships, full-time roles, and collaborative cloud or AI builds.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ember">
                  Direct Email
                </p>
                <p className="truncate font-display text-sm font-semibold text-white">
                  {profile.email}
                </p>
              </div>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-ember hover:text-ember"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <input name="name" required placeholder="Your name" aria-label="Name" className={inputCls} />
              <input name="email" type="email" required placeholder="Your email" aria-label="Email" className={inputCls} />
            </div>
            <input name="subject" required placeholder="Subject" aria-label="Subject" className={inputCls} />
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell me about your role, project, or idea..."
              aria-label="Message"
              className={inputCls}
            />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <FolioBtn type="submit" variant="orange" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </FolioBtn>
              <p role="status" className="text-xs text-white/60">
                {status === 'sent' && <span className="text-emerald-400">Message sent. Thank you!</span>}
                {status === 'error' && <span className="text-rose-400">Could not send. Email directly.</span>}
                {!endpoint && status === 'idle' && 'Opens your email client'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
