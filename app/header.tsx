'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_RU = [
  { label: 'кейсы', href: '/#cases' },
  { label: 'опыт', href: '/#experience' },
  { label: 'контакты', href: '/#contacts' },
]

const NAV_EN = [
  { label: 'cases', href: '/en#cases' },
  { label: 'experience', href: '/en#experience' },
  { label: 'contact', href: '/en#contacts' },
]

export function Header() {
  const pathname = usePathname()
  const isEn = pathname === '/en' || pathname?.startsWith('/en/')
  const nav = isEn ? NAV_EN : NAV_RU

  return (
    <header className="relative z-10 flex items-center justify-between font-[family-name:var(--font-geist-mono)] text-sm">
      <Link
        href={isEn ? '/en' : '/'}
        className="text-zinc-100 transition-colors hover:text-sky-300"
      >
        <span className="text-sky-300">~/</span>sagadav
      </Link>
      <nav className="flex items-center gap-4 text-zinc-400">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="transition-colors hover:text-sky-300">
            {item.label}
          </Link>
        ))}
        <Link
          href={isEn ? '/' : '/en'}
          className="rounded border border-white/15 px-1.5 py-0.5 text-xs text-zinc-300 transition-colors hover:border-sky-300/60 hover:text-sky-300"
        >
          {isEn ? 'RU' : 'EN'}
        </Link>
      </nav>
    </header>
  )
}
