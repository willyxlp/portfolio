import { usePrefs } from '../context/Preferences'
import { Section } from './ui'

export default function Skills() {
  const { skills } = usePrefs().t
  return (
    <Section id="skills" label={skills.label} title={skills.title} intro={skills.intro}>
      <div className="gap-x-12 sm:columns-2">
        {skills.groups.map((group, gi) => (
          <div key={group.category} className="mb-12 break-inside-avoid last:mb-0">
            <h3 data-reveal className="flex items-center gap-3 border-b-2 border-ink pb-2 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.025em]">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-accent" />
              {group.category}
            </h3>
            <ul>
              {group.items.map((s, i) => (
                <li
                  key={s.name}
                  data-reveal
                  style={{ '--i': i }}
                  className="group border-b border-line py-3 transition-colors duration-300 hover:bg-surface"
                >
                  <p className="text-[15.5px] transition-transform duration-300 group-hover:translate-x-1">{s.name}</p>
                  <p className="text-[13.5px] text-muted transition-transform duration-300 group-hover:translate-x-1">
                    {s.where}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
