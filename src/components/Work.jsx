import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { shared } from '../data/content'
import { usePrefs } from '../context/Preferences'
import { ExternalLink, Section, TagList } from './ui'

function Venture({ v, ui, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const links = shared.ventureLinks[v.id] ?? []

  return (
    <li
      data-reveal
      style={{ '--i': index % 2 }}
      className="grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
    >
      <div className="text-sm text-muted">
        <p className="font-semibold text-ink">{v.period}</p>
        <p className="mt-2">{v.role}</p>
        {v.place && <p>{v.place}</p>}
      </div>

      <article className="min-w-0">
        <h4 className="font-display text-[2rem] font-semibold leading-tight tracking-[-0.035em]">{v.name}</h4>
        <p className="mt-3 max-w-[40rem]">{v.summary}</p>

        <div className="mt-5 max-w-[40rem] rounded-r-xl border-l-[3px] border-accent bg-surface py-3 pl-4 pr-4">
          <p className="text-sm font-medium text-accent">{ui.tookFromIt}</p>
          <p className="mt-1 text-[15.5px]">{v.learned}</p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-muted transition-colors hover:text-accent"
        >
          {open ? ui.hideDetails : v.ended ? ui.showDetails : ui.showDetailsOngoing}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>

        {/* Animated expand: grid rows 0fr → 1fr */}
        <div
          id={panelId}
          inert={!open}
          className={`grid max-w-[40rem] transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden">
            <ul className="mt-1 space-y-2 text-[15.5px]">
              {v.did.map((d) => (
                <li key={d} className="relative pl-5 before:absolute before:left-0 before:top-[0.62em] before:size-1.5 before:rounded-full before:bg-accent">
                  {d}
                </li>
              ))}
            </ul>
            {v.ended && (
              <>
                <p className="mt-5 text-sm font-medium text-accent">{ui.whyEnded}</p>
                <p className="mt-1 pb-2 text-[15.5px]">{v.ended}</p>
              </>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <TagList items={v.skills} label={v.name} />
          {links.length > 0 && (
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
              {links.map((l) => (
                <ExternalLink key={l.href} href={l.href}>
                  {l.label}
                </ExternalLink>
              ))}
            </p>
          )}
        </div>
      </article>
    </li>
  )
}

export default function Work() {
  const { t } = usePrefs()
  const { work, ui } = t
  return (
    <Section id="work" label={work.label} title={work.title} intro={work.intro}>
      <h3 data-reveal className="text-sm font-medium text-muted">
        {ui.pastVentures}
      </h3>
      <ul className="mt-7">
        {work.ventures.map((v, i) => (
          <Venture key={v.id} v={v} ui={ui} index={i} />
        ))}
      </ul>

      <h3 data-reveal className="mt-16 border-t border-line pt-10 text-sm font-medium text-muted">
        {ui.coursework}
      </h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {work.coursework.map((c, i) => (
          <li
            key={c.language}
            data-reveal
            style={{ '--i': i % 2 }}
            className="rounded-[1.25rem] border border-line p-5 transition-colors duration-300 hover:border-ink"
          >
            <p className="text-sm text-accent">{c.area}</p>
            <p className="mt-0.5 font-display text-[1.35rem] font-semibold tracking-[-0.025em]">{c.language}</p>
            <p className="mt-2 text-[15.5px]">{c.text}</p>
            {c.linkLabel && (
              <p className="mt-3 text-[15px]">
                <ExternalLink href={shared.passwordChecker}>{c.linkLabel}</ExternalLink>
              </p>
            )}
          </li>
        ))}
      </ul>

      <h3 data-reveal className="mt-12 text-sm font-medium text-muted">
        {ui.certificates}
      </h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {work.certificates.map((c, i) => (
          <li key={c.name} data-reveal style={{ '--i': i }} className="rounded-[1.25rem] bg-surface px-5 py-4">
            <p className="text-[15.5px] font-medium">{c.name}</p>
            <p className="text-sm text-muted">
              {c.issuer} · {c.date}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
