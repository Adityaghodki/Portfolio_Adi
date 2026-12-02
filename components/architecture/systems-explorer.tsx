'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { ArchitectureDiagram } from './architecture-diagram'
import { cachingDiagram, eventDrivenDiagram, pipelineDiagram } from '@/data/diagrams'
import { cn } from '@/lib/utils'

const tabs = [
  {
    diagram: eventDrivenDiagram,
    principle: 'Decouple in time',
    body: 'A durable log lets producers and consumers evolve, scale and fail independently. The price is eventual consistency and the need for idempotent consumers.',
  },
  {
    diagram: pipelineDiagram,
    principle: 'Keep heavy work off the request path',
    body: 'Signed uploads and queued workers keep the API fast. The price is more moving parts and the need to expose processing state to clients.',
  },
  {
    diagram: cachingDiagram,
    principle: 'Reject early, read cheaply',
    body: 'Rate limiting protects everything behind it; caching protects the database. The price is cache invalidation and choosing sensible TTLs.',
  },
]

export function SystemsExplorer() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1
    let next = active
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const current = tabs[active]

  return (
    <div className="flex flex-col gap-10">
      <div
        role="tablist"
        aria-label="System diagrams"
        onKeyDown={onKeyDown}
        className="grid border-t border-border md:grid-cols-3"
      >
        {tabs.map((t, i) => (
          <button
            key={t.diagram.id}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            id={`tab-${t.diagram.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`panel-${t.diagram.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'relative flex items-baseline gap-3 border-b border-border py-4 text-left transition-colors md:border-b-0 md:pr-6',
              i === active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 top-[-1px] h-px origin-left bg-accent transition-transform duration-500',
                i === active ? 'scale-x-100' : 'scale-x-0',
              )}
            />
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-lg font-medium tracking-tight">{t.diagram.title}</span>
          </button>
        ))}
      </div>

      <div
        key={current.diagram.id}
        role="tabpanel"
        id={`panel-${current.diagram.id}`}
        aria-labelledby={`tab-${current.diagram.id}`}
        className="tab-panel-enter grid gap-10 lg:grid-cols-12 [&>*]:min-w-0"
      >
        <div className="flex flex-col gap-3 lg:col-span-3">
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Principle</p>
          <p className="text-2xl leading-tight font-medium tracking-tight text-balance">{current.principle}</p>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{current.body}</p>
        </div>
        <div className="lg:col-span-9">
          <ArchitectureDiagram key={current.diagram.id} diagram={current.diagram} />
        </div>
      </div>
    </div>
  )
}
