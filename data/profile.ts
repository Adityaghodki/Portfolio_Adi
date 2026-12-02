export type SocialLink = {
  label: string
  href: string
  handle: string
}

export const profile = {
  name: 'Aditya Ghodki',
  firstName: 'Aditya',
  role: 'Computer Science & Engineering Student',
  headline: ['Building systems.', 'Understanding how', 'they work.'],
  summary:
    "I'm Aditya, a Computer Science and Engineering student interested in backend engineering, distributed systems, cloud infrastructure and applied AI research.",
  focusAreas: [
    'Backend Engineering',
    'Distributed Systems',
    'Cloud Infrastructure',
    'Applied AI Research',
  ],
  email: 'ghodkiaditya@gmail.com',
  education: {
    institution: 'Government College of Engineering, Aurangabad',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    expectedGraduation: '2027',
  },
  /**
   * Set `openToWork` to true only when actively seeking roles.
   * When false, the header shows a neutral student status instead.
   */
  availability: {
    openToWork: false,
    openLabel: 'Open to opportunities',
    defaultLabel: 'B.Tech CSE · Class of 2027',
  },
  socials: {
    github: {
      label: 'GitHub',
      href: 'https://github.com/Adityaghodki',
      handle: 'Adityaghodki',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/adityaghodki/',
      handle: 'adityaghodki',
    },
  } satisfies Record<string, SocialLink>,
} as const

export const mailto = `mailto:${profile.email}`

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const
