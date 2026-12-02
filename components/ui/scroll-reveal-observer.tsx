'use client'

import { useEffect } from 'react'

export function ScrollRevealObserver() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const root = document.documentElement
    root.classList.add('reveal-ready')

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))

    const revealElement = (el: HTMLElement) => {
      el.setAttribute('data-visible', 'true')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealElement(entry.target as HTMLElement)
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    for (const el of elements) {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.95) {
        revealElement(el)
      } else {
        observer.observe(el)
      }
    }

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  return null
}
