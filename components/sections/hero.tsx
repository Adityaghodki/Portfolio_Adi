'use client'

import { useRef } from 'react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${x.toFixed(2)}%`)
    el.style.setProperty('--my', `${y.toFixed(2)}%`)
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28"
    >
      <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="hero-spotlight pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        aria-hidden="true"
      />
      <div
        className="ambient-orb pointer-events-none absolute -top-24 right-[10%] -z-10 size-[34rem] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-5 pb-12 md:px-10 md:pb-16">
        <p
          className="fade-in font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase md:text-xs"
          style={{ '--delay': '100ms' } as React.CSSProperties}
        >
          Computer Science Engineering <span className="text-accent">/</span> Software
          Development
        </p>

        <h1
          id="hero-title"
          className="mt-6 text-[clamp(2.75rem,9.5vw,9rem)] leading-[0.92] font-medium tracking-[-0.04em]"
        >
          {profile.headline.map((line, i) => (
            <span key={line} className="mask-line -mb-[0.12em] block overflow-hidden pb-[0.18em]">
              <span
                className={i === 2 ? 'text-muted-foreground' : undefined}
                style={{ '--delay': `${200 + i * 120}ms` } as React.CSSProperties}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p
            className="fade-in max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-7 md:text-xl"
            style={{ '--delay': '650ms' } as React.CSSProperties}
          >
            {profile.summary}
          </p>

          <div
            className="fade-in flex flex-wrap gap-3 md:col-span-5 md:justify-end"
            style={{ '--delay': '800ms' } as React.CSSProperties}
          >
            <a
              href="#projects"
              className="btn-shimmer group inline-flex h-12 items-center gap-3 bg-foreground px-5 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground"
            >
              Explore My Work
              <ArrowDownRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-3 border border-border-strong px-5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Get In Touch
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <div
        className="fade-in border-y border-border"
        style={{ '--delay': '950ms' } as React.CSSProperties}
      >
        <ul className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {profile.focusAreas.map((area, i) => (
            <li
              key={area}
              className="group relative flex items-center gap-3 border-border px-5 py-4 font-mono text-[11px] tracking-[0.15em] uppercase transition-colors duration-300 hover:bg-surface/60 md:border-l md:px-10 md:first:border-l-0 [&:nth-child(even)]:border-l md:[&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="transition-colors duration-300 group-hover:text-foreground">
                {area}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
