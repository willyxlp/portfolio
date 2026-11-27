import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { shared } from '../data/content'
import { usePrefs } from '../context/Preferences'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Highlight } from './ui'

export default function Contact() {
  const { t } = usePrefs()
  const { contact, ui } = t
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shared.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable: the address is still visible to copy by hand */
    }
  }

  const row =
    'group flex min-h-16 items-center justify-between gap-4 border-b border-on-band/20 py-4 transition-all duration-300 hover:pl-2'

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-band text-on-band"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="float absolute -left-24 -top-24 size-96 rounded-full bg-[#c2384f]/40 blur-3xl" />
        <div className="float absolute -bottom-32 right-0 size-[28rem] rounded-full bg-black/30 blur-3xl" style={{ animationDelay: '-5s' }} />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:py-32">
        <div data-reveal>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-on-band/80">
            <span aria-hidden="true" className="h-px w-6 bg-on-band/60" />
            {contact.label}
          </p>
          <h2 id="contact-title" className="mt-3 font-serif text-[clamp(3.25rem,7.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.02em]">
            <Highlight text={contact.title} className="italic font-normal" />
          </h2>
          <p className="mt-6 max-w-md text-on-band/80">{contact.text}</p>
        </div>

        <ul data-reveal style={{ '--i': 1 }} className="self-end border-t border-on-band/20 text-[17px]">
          <li className="flex min-h-16 items-center justify-between gap-4 border-b border-on-band/20 py-4">
            <a href={`mailto:${shared.email}`} className="inline-flex min-w-0 items-center gap-3 transition-opacity hover:opacity-80">
              <Mail aria-hidden="true" className="size-5 shrink-0" />
              <span className="truncate">{shared.email}</span>
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-on-band/30 px-3 text-sm transition-colors hover:bg-on-band hover:text-band"
            >
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              <span aria-live="polite">{copied ? ui.copied : ui.copy}</span>
            </button>
          </li>
          <li>
            <a href={shared.links.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
              <span className="inline-flex items-center gap-3">
                <LinkedInIcon className="size-5" /> LinkedIn
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </li>
          <li>
            <a href={shared.links.github} target="_blank" rel="noopener noreferrer" className={row}>
              <span className="inline-flex items-center gap-3">
                <GitHubIcon className="size-5" /> GitHub
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </li>
        </ul>
      </div>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t border-on-band/15 px-5 py-6 text-sm text-on-band/70 sm:px-8">
        <p>
          © {new Date().getFullYear()} {shared.fullName}
        </p>
        <a href="#top" className="transition-colors hover:text-on-band">
          {ui.backToTop} ↑
        </a>
      </footer>
    </section>
  )
}
