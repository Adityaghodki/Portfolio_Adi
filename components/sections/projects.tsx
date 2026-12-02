import { ProjectCase } from '@/components/projects/project-case'
import { SectionHeader } from '@/components/ui/section-header'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section aria-labelledby="projects-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <span id="projects" aria-hidden="true" />
      <SectionHeader
        index="02"
        label="Selected projects"
        title="Systems, documented as case studies."
        id="projects-title"
      />
      <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-32">
        {projects.map((project) => (
          <ProjectCase key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
