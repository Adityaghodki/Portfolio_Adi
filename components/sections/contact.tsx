import { ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '@/components/ui/external-link'
import { mailto, profile } from '@/data/profile'

const links = [profile.socials.github, profile.socials.linkedin]

export function Contact() {
  return (
    <section aria-labelledby="contact-title" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <span id="contact" aria-hidden="true" />
        <p className="reveal font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <span className="text-accent">07</span> / Contact
        </p>
        <h2
          id="contact-title"
          className="reveal mt-8 max-w-5xl text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-balance"
        >
          Have something interesting to build?
        </h2>
        <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          I&apos;m always interested in discussing software engineering, backend systems,
          distributed architecture and research.
        </p>

        <ul className="reveal mt-16 flex flex-col">
          <li className="border-t border-border">
            <a
              href={mailto}
              className="group flex items-center justify-between gap-4 px-2 py-6 transition-all duration-300 hover:bg-surface/60 hover:px-4 hover:text-accent"
            >
              <span className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
                <span className="w-24 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  Email
                </span>
                <span className="text-xl font-medium tracking-tight break-all md:text-3xl">
                  {profile.email}
                </span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </li>
          {links.map((link) => (
            <li key={link.label} className="border-t border-border last:border-b">
              <ExternalLink
                href={link.href}
                className="group flex items-center justify-between gap-4 px-2 py-6 transition-all duration-300 hover:bg-surface/60 hover:px-4 hover:text-accent"
              >
                <span className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
                  <span className="w-24 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    {link.label}
                  </span>
                  <span className="text-xl font-medium tracking-tight md:text-3xl">{link.handle}</span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
