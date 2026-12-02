'use client'

import { useEffect, useRef } from 'react'
import { mailto, navItems, profile } from '@/data/profile'
import { ExternalLink } from '@/components/ui/external-link'
import { cn } from '@/lib/utils'

type MobileMenuProps = {
  open: boolean
  status: string
  onNavigate: () => void
}

export function MobileMenu({ open, status, onNavigate }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (open) firstLinkRef.current?.focus()
  }, [open])

  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className={cn(
        'h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-5 pt-8 pb-10 md:hidden',
      )}
    >
      <nav aria-label="Mobile">
        <ol className="flex flex-col">
          {navItems.map((item, i) => (
            <li key={item.href} className="border-b border-border">
              <a
                ref={i === 0 ? firstLinkRef : undefined}
                href={item.href}
                onClick={onNavigate}
                className="flex items-baseline gap-4 py-4 text-3xl font-medium tracking-tight"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-10 flex flex-col gap-3 font-mono text-xs text-muted-foreground">
        <p>{status}</p>
        <a href={mailto} className="text-foreground">
          {profile.email}
        </a>
        <div className="flex gap-6">
          <ExternalLink href={profile.socials.github.href} className="text-foreground">
            GitHub
          </ExternalLink>
          <ExternalLink href={profile.socials.linkedin.href} className="text-foreground">
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </div>
  )
}
