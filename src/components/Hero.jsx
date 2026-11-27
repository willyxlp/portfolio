import { ArrowDown, Mail } from 'lucide-react'
import { shared } from '../data/content'
import { usePrefs } from '../context/Preferences'
import { GitHubIcon, LinkedInIcon } from './icons'

const pill =
  'inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-[15px] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-bg hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]'

export default function Hero() {
  const { t } = usePrefs()
  const h = t.hero
  const { photo } = shared

  return (
    <section id="top" aria-label={h.kicker} className="relative isolate overflow-hidden">
      {/* Soft colour fields behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="float absolute -right-24 -top-32 size-[34rem] rounded-full bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] blur-3xl" />
        <div
          className="float absolute -left-40 top-1/2 size-[26rem] rounded-full bg-[color-mix(in_oklab,var(--muted)_14%,transparent)] blur-3xl"
          style={{ animationDelay: '-6s' }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-14 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="order-2 md:order-1">
            <p className="rise inline-flex items-center gap-2 rounded-2xl bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-3 py-1 text-sm font-medium text-accent">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {h.kicker}
            </p>
            <h1 className="mt-5 font-display text-[clamp(3.5rem,10vw,7.25rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              <span className="rise block" style={{ '--i': 1 }}>
                {shared.firstName}
              </span>
              <span className="rise block text-accent" style={{ '--i': 2 }}>
                {shared.lastName}
                <span className="text-ink">.</span>
              </span>
            </h1>
            <p
              className="rise mt-7 max-w-2xl font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-[1.25] tracking-[-0.02em]"
              style={{ '--i': 3 }}
            >
              {h.statement}
            </p>
            <p className="rise mt-5 max-w-xl text-muted" style={{ '--i': 4 }}>
              {h.intro}
            </p>

            <ul className="rise mt-8 flex flex-wrap gap-2.5" style={{ '--i': 5 }} aria-label="Links">
              <li>
                <a className={pill} href={shared.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon className="size-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a className={pill} href={shared.links.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon className="size-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[15px] font-medium text-bg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-12px_var(--accent)]"
                  href="#contact"
                >
                  <Mail className="size-4" aria-hidden="true" /> {t.ui.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="order-1 md:order-2">
            <div className="group relative mx-auto w-full max-w-[18rem] md:max-w-none">
              <div
                aria-hidden="true"
                className="frame-in absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] bg-accent transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"
              />
              <div className="rise relative overflow-hidden rounded-[1.75rem]" style={{ '--i': 1 }}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${photo.webp[640]} 640w, ${photo.webp[1000]} 1000w`}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 288px"
                  />
                  <img
                    src={photo.jpg[640]}
                    srcSet={`${photo.jpg[640]} 640w, ${photo.jpg[1000]} 1000w`}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 288px"
                    alt={h.photoAlt}
                    width="1000"
                    height="1000"
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#story"
          className="rise mt-16 hidden items-center gap-2 text-sm text-muted transition-colors hover:text-ink md:inline-flex"
          style={{ '--i': 6 }}
        >
          <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" /> {t.ui.readStory}
        </a>
      </div>
    </section>
  )
}
