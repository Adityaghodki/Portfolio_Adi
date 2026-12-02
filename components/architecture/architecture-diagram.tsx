'use client'

import { useId, useMemo, useState, type KeyboardEvent } from 'react'
import {
  DIAGRAM_W,
  NODE_H,
  NODE_W,
  type Diagram,
  type DiagramEdge,
  type DiagramNode,
} from '@/data/diagrams'
import { cn } from '@/lib/utils'

const edgeKey = (e: Pick<DiagramEdge, 'from' | 'to'>) => `${e.from}>${e.to}`

type Geometry = { d: string; lx: number; ly: number; anchor: 'middle' | 'start' }

function edgeGeometry(a: DiagramNode, b: DiagramNode, edge: DiagramEdge): Geometry {
  const ax = a.x + NODE_W / 2
  const ay = a.y + NODE_H / 2
  const bx = b.x + NODE_W / 2
  const by = b.y + NODE_H / 2
  const dx = bx - ax
  const dy = by - ay

  if (edge.route) {
    const [lx, ly] = edge.labelAt ?? [(ax + bx) / 2, Math.min(ay, by) - 10]
    return { d: edge.route, lx, ly, anchor: 'middle' }
  }

  if (Math.abs(dy) < 1) {
    const sx = dx > 0 ? a.x + NODE_W : a.x
    const ex = dx > 0 ? b.x : b.x + NODE_W
    return { d: `M${sx} ${ay} H${ex}`, lx: (sx + ex) / 2, ly: ay - 8, anchor: 'middle' }
  }

  if (Math.abs(dx) < 1) {
    const sy = dy > 0 ? a.y + NODE_H : a.y
    const ey = dy > 0 ? b.y : b.y + NODE_H
    return { d: `M${ax} ${sy} V${ey}`, lx: ax + 8, ly: (sy + ey) / 2 + 4, anchor: 'start' }
  }

  const sy = dy > 0 ? a.y + NODE_H : a.y
  const ex = dx > 0 ? b.x : b.x + NODE_W
  return {
    d: `M${ax} ${sy} V${by} H${ex}`,
    lx: ax + 8,
    ly: (sy + by) / 2 + 4,
    anchor: 'start',
  }
}

const kindLabel: Record<NonNullable<DiagramNode['kind']>, string> = {
  service: 'Service',
  store: 'Data store',
  queue: 'Log / queue',
  external: 'Integration boundary',
  client: 'Entry / exit',
}

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const uid = useId().replace(/:/g, '')
  const [scenarioId, setScenarioId] = useState(diagram.scenarios[0]?.id ?? '')
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string>(diagram.nodes[0].id)

  const nodeById = useMemo(
    () => new Map(diagram.nodes.map((n) => [n.id, n])),
    [diagram.nodes],
  )
  const scenario = diagram.scenarios.find((s) => s.id === scenarioId)
  const selected = nodeById.get(selectedId) ?? diagram.nodes[0]

  const { activeNodes, activeEdges } = useMemo(() => {
    const nodes = new Set<string>()
    const edges = new Set<string>()
    if (hoverId) {
      nodes.add(hoverId)
      for (const e of diagram.edges) {
        if (e.from === hoverId || e.to === hoverId) {
          edges.add(edgeKey(e))
          nodes.add(e.from)
          nodes.add(e.to)
        }
      }
    } else if (scenario) {
      for (const key of scenario.edges) {
        edges.add(key)
        const [from, to] = key.split('>')
        nodes.add(from)
        nodes.add(to)
      }
    }
    return { activeNodes: nodes, activeEdges: edges }
  }, [hoverId, scenario, diagram.edges])

  const onNodeKey = (e: KeyboardEvent<SVGGElement>, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelectedId(id)
    }
  }

  const titleId = `${uid}-title`
  const descId = `${uid}-desc`

  return (
    <figure className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          <span className="size-1.5 bg-accent" aria-hidden="true" />
          {diagram.status}
        </p>
        {diagram.scenarios.length > 1 && (
          <div
            role="group"
            aria-label={`${diagram.title} scenarios`}
            className="flex flex-wrap gap-1"
          >
            {diagram.scenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === scenarioId}
                onClick={() => setScenarioId(s.id)}
                className={cn(
                  'border px-2.5 py-1 font-mono text-[11px] tracking-wide transition-colors',
                  s.id === scenarioId
                    ? 'border-accent text-accent'
                    : 'border-border text-muted-foreground hover:border-border-strong hover:text-foreground',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <svg
          viewBox={`-10 -10 ${DIAGRAM_W + 20} ${diagram.height + 20}`}
          className="h-auto w-full min-w-[640px] select-none"
          role="group"
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <title id={titleId}>{diagram.title}</title>
          <desc id={descId}>{diagram.caption}</desc>
          <defs>
            <marker
              id={`${uid}-arrow`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="var(--border-strong)" />
            </marker>
            <marker
              id={`${uid}-arrow-active`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
            </marker>
          </defs>

          <g aria-hidden="true">
            {diagram.edges.map((edge) => {
              const a = nodeById.get(edge.from)
              const b = nodeById.get(edge.to)
              if (!a || !b) return null
              const key = edgeKey(edge)
              const active = activeEdges.has(key)
              const g = edgeGeometry(a, b, edge)
              return (
                <g
                  key={key}
                  className="transition-opacity duration-300"
                  opacity={activeEdges.size && !active ? 0.35 : 1}
                >
                  <path
                    d={g.d}
                    fill="none"
                    stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={active ? 1.5 : 1}
                    markerEnd={`url(#${uid}-arrow${active ? '-active' : ''})`}
                    className={cn(
                      'transition-[stroke] duration-300',
                      active && hoverId && 'edge-flow',
                    )}
                  />
                  {edge.label && (
                    <text
                      x={g.lx}
                      y={g.ly}
                      textAnchor={g.anchor}
                      className="font-mono"
                      fontSize="10"
                      fill={active ? 'var(--accent)' : 'var(--muted-foreground)'}
                      stroke="var(--background)"
                      strokeWidth="4"
                      paintOrder="stroke"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              )
            })}
          </g>

          {diagram.nodes.map((node) => {
            const active = activeNodes.has(node.id)
            const isSelected = node.id === selectedId
            const dimmed = activeNodes.size > 0 && !active
            const kind = node.kind ?? 'service'
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.label}, ${node.sub}`}
                transform={`translate(${node.x} ${node.y})`}
                className="cursor-pointer outline-none transition-opacity duration-300 focus-visible:[&>rect:first-child]:stroke-accent"
                opacity={dimmed ? 0.4 : 1}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => onNodeKey(e, node.id)}
                onMouseEnter={() => setHoverId(node.id)}
                onMouseLeave={() => setHoverId(null)}
                onFocus={() => setHoverId(node.id)}
                onBlur={() => setHoverId(null)}
              >
                <rect
                  width={NODE_W}
                  height={NODE_H}
                  rx="2"
                  fill={isSelected ? 'var(--surface)' : 'var(--background)'}
                  stroke={
                    isSelected || active ? 'var(--accent)' : 'var(--border-strong)'
                  }
                  strokeWidth={isSelected ? 1.5 : 1}
                  strokeDasharray={kind === 'external' ? '4 4' : undefined}
                  className="transition-[stroke,fill] duration-300"
                />
                {(kind === 'store' || kind === 'queue') && (
                  <rect
                    width="3"
                    height={NODE_H}
                    fill={active || isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                    className="transition-[fill] duration-300"
                  />
                )}
                <text
                  x={NODE_W / 2}
                  y={26}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="500"
                  fill="var(--foreground)"
                >
                  {node.label}
                </text>
                <text
                  x={NODE_W / 2}
                  y={44}
                  textAnchor="middle"
                  fontSize="10"
                  className="font-mono"
                  fill="var(--muted-foreground)"
                >
                  {node.sub}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="grid gap-4 border-t border-border pt-4 md:grid-cols-2">
        <div aria-live="polite">
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            {kindLabel[selected.kind ?? 'service']}
          </p>
          <p className="mt-1 text-base font-medium">{selected.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">
            {selected.detail}
          </p>
        </div>
        <div>
          {scenario && (
            <>
              <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                Flow: {scenario.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                {scenario.description}
              </p>
            </>
          )}
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-muted-foreground">
        <span className="text-pretty">{diagram.caption}</span>
        <span className="font-mono text-[11px] md:hidden">Scroll to see more</span>
        <span className="hidden font-mono text-[11px] md:inline">
          Hover or focus a node to trace its connections
        </span>
      </figcaption>
    </figure>
  )
}
