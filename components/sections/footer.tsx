import { ArrowUp } from 'lucide-react'
import { ExternalLink } from '@/components/ui/external-link'
import { mailto, profile } from '@/data/profile'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-mono text-xs text-muted-foreground">
          <span className="text-foreground">{profile.name}</span> © {year}
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
          <li>
            <ExternalLink href={profile.socials.github.href} className="link-underline pb-0.5">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.socials.linkedin.href} className="link-underline pb-0.5">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a href={mailto} className="link-underline pb-0.5">
              Email
            </a>
          </li>
          <li>
            <a href="#top" className="group inline-flex items-center gap-1.5">
              <span className="link-underline pb-0.5">Back to top</span>
              <ArrowUp
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
