'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './theme-provider'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className={cn(
        'group relative inline-flex h-9 items-center gap-2 border border-border px-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase transition-all duration-300 hover:border-accent hover:text-foreground',
        className,
      )}
    >
      <span className="relative size-3.5 overflow-hidden" aria-hidden="true">
        <Sun
          className={cn(
            'absolute inset-0 size-3.5 transition-all duration-500 ease-[var(--ease-out-expo)]',
            isLight
              ? 'rotate-0 scale-100 opacity-100 text-accent'
              : '-rotate-90 scale-50 opacity-0',
          )}
        />
        <Moon
          className={cn(
            'absolute inset-0 size-3.5 transition-all duration-500 ease-[var(--ease-out-expo)]',
            !isLight
              ? 'rotate-0 scale-100 opacity-100 text-accent'
              : 'rotate-90 scale-50 opacity-0',
          )}
        />
      </span>
      <span className="hidden sm:inline">{isLight ? 'Light' : 'Dark'}</span>
    </button>
  )
}
