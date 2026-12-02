'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { navItems, profile } from '@/data/profile'
import { cn } from '@/lib/utils'
import { MobileMenu } from './mobile-menu'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('')
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0)

      let current = ''
      for (const item of navItems) {
        const id = item.href.replace('#', '')
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= 160) current = item.href
        }
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 768px)')
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
      document.body.style.overflow = ''
    }
  }, [open])

  const status = profile.availability.openToWork
    ? profile.availability.openLabel
    : profile.availability.defaultLabel

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500',
        scrolled || open
          ? 'border-border bg-background/85 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a
          href="#top"
          className="font-mono text-xs font-medium tracking-[0.2em] uppercase"
          onClick={() => setOpen(false)}
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-5 md:gap-7">
          <p className="hidden items-center gap-2.5 font-mono text-[11px] tracking-wide text-muted-foreground lg:flex">
            <span
              className={cn(
                'size-1.5 rounded-full',
                profile.availability.openToWork ? 'pulse-dot bg-accent' : 'bg-muted-foreground',
              )}
              aria-hidden="true"
            />
            {status}
          </p>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = activeId === item.href
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={cn(
                        'link-underline pb-0.5 text-sm transition-colors',
                        isActive
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                      style={
                        isActive
                          ? { backgroundSize: '100% 1px', color: 'var(--foreground)' }
                          : undefined
                      }
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <ThemeToggle />

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-10 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-accent transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <MobileMenu open={open} onNavigate={() => setOpen(false)} status={status} />
    </header>
  )
}
