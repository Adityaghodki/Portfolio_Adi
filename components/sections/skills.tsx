import { SectionHeader } from '@/components/ui/section-header'
import { profile } from '@/data/profile'
import { skillGroups } from '@/data/skills'

export function Skills() {
  const { education } = profile
  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <span id="skills" aria-hidden="true" />
      <SectionHeader index="05" label="Skills" title="A technical index." id="skills-title" />

      <dl className="mt-16 md:mt-24">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            style={{ '--stagger': `${i * 70}ms` } as React.CSSProperties}
            className="reveal group grid gap-3 border-t border-border py-6 transition-colors duration-300 hover:border-accent/60 md:grid-cols-12 md:gap-6"
          >
            <dt className="flex items-baseline gap-4 md:col-span-4">
              <span className="font-mono text-xs text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase transition-colors group-hover:text-foreground">
                {group.title}
              </span>
            </dt>
            <dd className="md:col-span-8">
              <ul className="flex flex-wrap gap-x-2 gap-y-1 text-xl leading-snug tracking-tight md:text-2xl">
                {group.items.map((item, j) => (
                  <li key={item} className="transition-colors duration-200 hover:text-accent">
                    {item}
                    {j < group.items.length - 1 && (
                      <span aria-hidden="true" className="text-border-strong">
                        {' /'}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="education-title" className="reveal mt-24 grid gap-6 border-t border-border pt-6 md:grid-cols-12">
        <h3
          id="education-title"
          className="font-mono text-xs tracking-widest text-muted-foreground uppercase md:col-span-4"
        >
          <span className="text-accent">06</span> / Education
        </h3>
        <div className="md:col-span-5">
          <p className="text-xl font-medium tracking-tight">{education.institution}</p>
          <p className="mt-1 text-muted-foreground">
            {education.degree} — {education.field}
          </p>
        </div>
        <p className="font-mono text-sm text-muted-foreground md:col-span-3 md:text-right">
          Expected {education.expectedGraduation}
        </p>
      </section>
    </section>
  )
}
