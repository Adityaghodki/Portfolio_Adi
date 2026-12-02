import { SectionHeader } from '@/components/ui/section-header'

const principles = [
  {
    title: 'Trade-offs over defaults',
    body: 'Every architectural choice costs something. I want to know what, and why it is worth paying.',
  },
  {
    title: 'Failure is a design input',
    body: 'Retries, idempotency and dead-letter queues are part of the system, not afterthoughts.',
  },
  {
    title: 'Understand the layer below',
    body: 'Knowing how a queue, cache or model behaves internally makes the layer above more predictable.',
  },
]

const interests = [
  'APIs',
  'Asynchronous processing',
  'Event-driven architectures',
  'Caching',
  'Scalable infrastructure',
  'Model experimentation',
]

export function About() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <span id="about" aria-hidden="true" />
      <SectionHeader index="01" label="About" title="A little about what I build." id="about-title" />

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12">
        <div className="reveal flex flex-col gap-6 text-lg leading-relaxed text-pretty md:col-span-7 md:col-start-4 lg:col-span-5 lg:col-start-4">
          <p>
            I&apos;m a Computer Science and Engineering student who enjoys understanding how
            software systems work beneath the interface.
          </p>
          <p className="text-muted-foreground">
            My interests lie in backend development, distributed systems, cloud infrastructure
            and applied AI research.
          </p>
          <p className="text-muted-foreground">
            I enjoy working on problems involving APIs, asynchronous processing, event-driven
            architectures, caching, scalable infrastructure and model experimentation.
          </p>
          <p className="text-muted-foreground">
            I prefer understanding architectural decisions, engineering trade-offs and the
            reasoning behind a system rather than simply making something work.
          </p>
        </div>

        <aside
          aria-label="Engineering philosophy"
          className="reveal flex flex-col gap-10 md:col-span-9 md:col-start-4 lg:col-span-4 lg:col-start-9"
          style={{ '--stagger': '120ms' } as React.CSSProperties}
        >
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Principles
            </h3>
            <ol className="mt-4 flex flex-col">
              {principles.map((p, i) => (
                <li
                  key={p.title}
                  className="group grid grid-cols-[2rem_1fr] gap-2 border-t border-border py-4 transition-colors duration-300 hover:border-accent/60"
                >
                  <span className="font-mono text-xs text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-medium transition-colors duration-300 group-hover:text-accent">
                      {p.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Problems I enjoy
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((item) => (
                <li
                  key={item}
                  className="border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
