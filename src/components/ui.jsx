import { ArrowUpRight } from 'lucide-react'
import { usePrefs } from '../context/Preferences'

// Shared building blocks used by every section.

// Renders "Text with *highlighted* word": the starred part becomes burgundy.
export function Highlight({ text, className = 'text-accent' }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <span key={i} className={className}>
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  )
}

export function Section({ id, label, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-28">
        <header data-reveal className="md:sticky md:top-24 md:self-start">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {label}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-display text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[2.6rem]"
          >
            <Highlight text={title} />
          </h2>
          {intro && <p className="mt-4 max-w-xs text-[15px] text-muted">{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export function ExternalLink({ href, children, className = '' }) {
  const { t } = usePrefs()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-current ${className}`}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      <span className="sr-only">{t.ui.newTab}</span>
    </a>
  )
}

export function TagList({ items, label }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-surface px-2.5 py-0.5 text-[13px] leading-6 text-muted transition-colors duration-200 hover:bg-ink hover:text-bg"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
