import { profile } from '@/data/profile'

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  return 'http://localhost:3000'
}

export const siteUrl = resolveSiteUrl()

export const siteTitle = `${profile.name} — Software Engineer`
export const siteDescription =
  'Portfolio of Aditya Ghodki, a Computer Science and Engineering student focused on backend engineering, distributed systems, cloud infrastructure and applied AI research.'
