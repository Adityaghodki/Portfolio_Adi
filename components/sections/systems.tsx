import { SystemsExplorer } from '@/components/architecture/systems-explorer'
import { SectionHeader } from '@/components/ui/section-header'

export function Systems() {
  return (
    <section aria-labelledby="systems-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <span id="systems" aria-hidden="true" />
      <SectionHeader index="04" label="Engineering" title="How I think about systems." id="systems-title" />
      <div className="reveal mt-16 md:mt-24">
        <SystemsExplorer />
      </div>
    </section>
  )
}
