import Link from 'next/link'

const NAV = [
  { label: 'кейсы', href: '/#cases' },
  { label: 'опыт', href: '/#experience' },
  { label: 'контакты', href: '/#contacts' },
]

export function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between font-[family-name:var(--font-geist-mono)] text-sm">
      <Link href="/" className="text-zinc-100 transition-colors hover:text-sky-300">
        <span className="text-sky-300">~/</span>sagadav
      </Link>
      <nav className="flex items-center gap-4 text-zinc-400">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="transition-colors hover:text-sky-300">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
