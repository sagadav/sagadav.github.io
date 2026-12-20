import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Artur Sagadeev — Backend & Mobile Engineer (PHP / Laravel / React Native)',
  description:
    'Full-Stack PHP (Laravel, Symfony, PostgreSQL, Redis) & React Native engineer. Production case studies: cutting response times from 15.3s to 3s, fixing race conditions, shipping mobile billing.',
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children
}
