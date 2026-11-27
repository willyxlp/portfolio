import { usePrefs } from '../context/Preferences'
import { Section } from './ui'

// CEFR scale: A1 A2 B1 B2 C1 C2. "Native" fills every step.
const SCALE = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

function LanguageLevel({ name, level }) {
  const idx = SCALE.indexOf(level)
  const filled = idx === -1 ? SCALE.length : idx + 1
  return (
    <li className="py-2.5">
      <div className="flex items-baseline justify-between gap-3 text-[15px]">
        <span>{name}</span>
        <span className="text-sm font-semibold text-accent">{level}</span>
      </div>
      <div className="mt-2 grid grid-cols-6 gap-1" aria-hidden="true">
        {SCALE.map((s, i) => (
          <span key={s} className={`h-1.5 rounded-full ${i < filled ? 'bg-accent' : 'bg-line'}`} />
        ))}
      </div>
    </li>
  )
}

export default function Story() {
  const { story } = usePrefs().t
  return (
    <Section id="story" label={story.label} title={story.title}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
        <div className="max-w-[38rem] space-y-5 text-[17px] leading-[1.75]">
          {story.paragraphs.map((p, i) => (
            <p
              key={i}
              data-reveal
              style={{ '--i': i }}
              className={i === 0 ? 'font-display text-[1.3rem] font-medium leading-[1.5] tracking-[-0.015em]' : ''}
            >
              {p}
            </p>
          ))}
        </div>

        <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <dl className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {story.facts.map((f, i) => (
              <div key={f.label} data-reveal style={{ '--i': i + 1 }} className="rounded-2xl bg-surface px-4 py-3 text-[15px]">
                <dt className="text-[13px] font-medium text-muted">{f.label}</dt>
                <dd className="mt-0.5">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal style={{ '--i': 4 }} className="rounded-2xl bg-surface px-4 py-3">
            <h3 className="text-[13px] font-medium text-muted">{story.languagesTitle}</h3>
            <ul className="mt-1 divide-y divide-line">
              {story.languages.map((l) => (
                <LanguageLevel key={l.name} {...l} />
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
