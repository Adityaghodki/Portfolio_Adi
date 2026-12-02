import { ArrowUpRight, Plus } from 'lucide-react'
import { ArchitectureDiagram } from '@/components/architecture/architecture-diagram'
import { ExternalLink } from '@/components/ui/external-link'
import type { CaseStudyBlock, Project } from '@/data/projects'

export function StackList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-accent/60 hover:text-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

export function CaseBlock({ block }: { block: CaseStudyBlock }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4">
      <h4 className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">{block.title}</h4>
      {block.body && <p className="leading-relaxed text-pretty text-muted-foreground">{block.body}</p>}
      {block.points && (
        <ul className="flex flex-col gap-2">
          {block.points.map((pt) => (
            <li key={pt} className="grid grid-cols-[1rem_1fr] text-sm leading-relaxed text-muted-foreground">
              <span aria-hidden="true" className="text-border-strong">
                —
              </span>
              {pt}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function RepoLink({ href, name }: { href: string; name: string }) {
  return (
    <ExternalLink
      href={href}
      className="group inline-flex items-center gap-2 text-sm font-medium"
      aria-label={`${name} source code on GitHub`}
    >
      <span className="link-underline pb-0.5">View repository</span>
      <ArrowUpRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </ExternalLink>
  )
}

export function ProjectCase({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`
  return (
    <article aria-labelledby={headingId} className="reveal border-t border-border pt-8 md:pt-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-mono text-sm text-accent">{project.number}</span>
            <span className="text-right font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {project.category}
            </span>
          </div>
          <h3 id={headingId} className="text-4xl font-medium tracking-tight md:text-5xl">
            {project.name}
          </h3>
          <p className="leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
          <ul className="flex flex-col">
            {project.highlights.map((h) => (
              <li key={h} className="border-t border-border py-2.5 text-sm">
                {h}
              </li>
            ))}
          </ul>
          <StackList items={project.stack} label={`${project.name} technology stack`} />
          <div className="flex flex-wrap gap-6">
            <RepoLink href={project.repo} name={project.name} />
            {project.liveUrl && (
              <ExternalLink href={project.liveUrl} className="link-underline text-sm font-medium">
                Live demo
              </ExternalLink>
            )}
          </div>
        </div>

        <div className="rounded-sm border border-border/80 bg-surface/40 p-4 transition-colors duration-300 hover:border-border-strong md:p-6 lg:col-span-8">
          <ArchitectureDiagram diagram={project.diagram} />
        </div>
      </div>

      <details className="case-details group mt-10 border-t border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium">
          <span>
            <span className="group-open:hidden">Read the case study</span>
            <span className="hidden group-open:inline">Close the case study</span>
          </span>
          <Plus
            className="size-4 transition-transform duration-500 group-open:rotate-45"
            aria-hidden="true"
          />
        </summary>
        <div className="grid gap-x-12 gap-y-10 pb-10 md:grid-cols-2 lg:grid-cols-3">
          {project.caseStudy.map((block) => (
            <CaseBlock key={block.title} block={block} />
          ))}
        </div>
      </details>
    </article>
  )
}
