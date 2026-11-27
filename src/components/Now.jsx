import { usePrefs } from '../context/Preferences'
import { Section, TagList } from './ui'

function Progress({ stages, current, note, ui }) {
  const pct = ((current + 0.5) / stages.length) * 100
  return (
    <div data-reveal>
      <h4 className="text-sm font-medium text-muted">{ui.progress}</h4>
      <div className="relative mt-4 h-1.5 rounded-full bg-line" aria-hidden="true">
        <div
          className="progress-fill absolute inset-y-0 left-0 rounded-full bg-accent"
          style={{ width: `${pct}%` }}
        />
      </div>
      <ol className="mt-3 grid grid-cols-4 gap-2" aria-label={ui.progress}>
        {stages.map((stage, i) => {
          const state = i < current ? 'done' : i === current ? 'current' : 'next'
          return (
            <li
              key={stage}
              aria-current={state === 'current' ? 'step' : undefined}
              className={`text-[13px] ${state === 'current' ? 'font-semibold text-accent' : state === 'done' ? 'text-ink' : 'text-muted'}`}
            >
              {stage}
              <span className="sr-only">
                {' '}({state === 'done' ? ui.stageDone : state === 'current' ? ui.stageCurrent : ui.stageNext})
              </span>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-[15px] text-muted">{note}</p>
    </div>
  )
}

export default function Now() {
  const { t } = usePrefs()
  const { now, ui } = t
  const f = now.featured
  return (
    <Section id="now" label={now.label} title={now.title}>
      <article
        data-reveal
        className="relative overflow-hidden rounded-[1.75rem] bg-surface p-6 shadow-[0_30px_60px_-40px_color-mix(in_oklab,var(--accent)_60%,transparent)] sm:p-10"
      >
        <div
          aria-hidden="true"
          className="float pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[color-mix(in_oklab,var(--accent)_16%,transparent)] blur-2xl"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-medium text-bg">
              <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-bg motion-reduce:animate-none" />
              {ui.inProgress}
            </span>
            <span className="rounded-full border border-[color-mix(in_oklab,var(--accent)_30%,transparent)] px-3 py-1 text-accent">
              {f.label}
            </span>
          </div>
          <h3 className="mt-5 font-display text-[clamp(2.5rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">
            {f.name}
          </h3>
          <p className="mt-4 max-w-2xl font-display text-[1.4rem] font-medium leading-snug tracking-[-0.015em]">{f.summary}</p>

          <dl className="mt-9 grid gap-x-10 gap-y-6 border-t border-[color-mix(in_oklab,var(--accent)_20%,transparent)] pt-7 sm:grid-cols-2">
            {f.details.map((d, i) => (
              <div key={d.term} data-reveal style={{ '--i': i }}>
                <dt className="text-sm font-medium text-accent">{d.term}</dt>
                <dd className="mt-1 text-[15.5px]">{d.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 border-t border-[color-mix(in_oklab,var(--accent)_20%,transparent)] pt-7">
            <Progress stages={f.stages} current={f.currentStage} note={f.progressNote} ui={ui} />
          </div>
        </div>
      </article>

      <h3 data-reveal className="mt-16 text-sm font-medium text-muted">
        {ui.alsoBuilding}
      </h3>
      <ul className="mt-5 grid gap-4 lg:grid-cols-3">
        {now.also.map((p, i) => (
          <li
            key={p.name}
            data-reveal
            style={{ '--i': i }}
            className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-bg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_24px_48px_-32px_rgba(0,0,0,0.5)]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-50 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            <p className="text-sm text-accent">{p.label}</p>
            <h4 className="mt-1.5 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.03em]">{p.name}</h4>
            <p className="mt-3 text-[15px]">{p.summary}</p>
            {p.note && <p className="mt-3 text-[15px] text-muted">{p.note}</p>}
            <div className="mt-auto pt-5">
              <TagList items={p.tags} label={p.name} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
