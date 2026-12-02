import { ArchitectureDiagram } from '@/components/architecture/architecture-diagram'
import { CaseBlock, RepoLink, StackList } from '@/components/projects/project-case'
import { SectionHeader } from '@/components/ui/section-header'
import { research } from '@/data/projects'

export function Research() {
  return (
    <section
      aria-labelledby="research-title"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <span id="research" aria-hidden="true" />
        <SectionHeader index="03" label="Research" title="Retrieval, step by step." id="research-title" />

        <article aria-labelledby="research-project" className="mt-16 md:mt-24">
          <div className="reveal grid gap-8 md:grid-cols-12 [&>*]:min-w-0">
            <div className="flex flex-col gap-3 md:col-span-3">
              <span className="font-mono text-sm text-accent">{research.number}</span>
              <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                {research.category}
              </span>
              <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                Collaborative research project
              </span>
            </div>
            <div className="flex flex-col gap-6 md:col-span-9">
              <h3 id="research-project" className="text-4xl font-medium tracking-tight md:text-5xl">
                {research.name}
              </h3>
              <p className="max-w-3xl text-xl leading-snug text-pretty">{research.fullTitle}</p>
              <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">
                {research.description}
              </p>
              <StackList items={research.stack} label="Research technology stack" />
              <RepoLink href={research.repo} name={research.name} />
            </div>
          </div>

          <div className="reveal mt-16 rounded-sm border border-border/80 bg-background/60 p-4 transition-colors duration-300 hover:border-border-strong md:mt-20 md:p-6">
            <ArchitectureDiagram diagram={research.diagram} />
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-10 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
            {research.sections.map((s, i) => (
              <div
                key={s.title}
                className="reveal"
                style={{ '--stagger': `${i * 75}ms` } as React.CSSProperties}
              >
                <CaseBlock block={{ ...s, points: 'points' in s ? [...s.points] : undefined }} />
              </div>
            ))}
          </div>

          <p className="mt-12 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
            No results, publications or performance figures are presented here.
          </p>
        </article>
      </div>
    </section>
  )
}
