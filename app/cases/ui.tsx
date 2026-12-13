import Link from 'next/link'
import { ArrowLeftIcon } from 'lucide-react'

export const MONO = 'font-[family-name:var(--font-geist-mono)]'

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className={`${MONO} text-xs tracking-widest text-sky-300 uppercase`}>
      {'// '}
      {children}
    </p>
  )
}

export function CaseHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead: React.ReactNode
}) {
  return (
    <>
      <Link
        href="/#cases"
        className="mt-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-sky-300"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Все кейсы
      </Link>
      <header className="pt-10 pb-12 sm:pt-14">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tighter text-zinc-50 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-400">{lead}</p>
      </header>
    </>
  )
}

export function Block({
  label,
  children,
  article = false,
}: {
  label: string
  children: React.ReactNode
  // Как в статьях блога: заголовок над текстом, одна колонка по центру
  article?: boolean
}) {
  if (article) {
    return (
      // Весь текст статьи белый: и свои абзацы, и карточки, таблица, итог внутри блока
      <section className="py-8 text-zinc-50 [&>ul>li>p]:text-zinc-50 [&_td]:text-zinc-50 [&_.glass>ul]:text-zinc-50">
        <h2 className="mb-5 text-xl font-medium tracking-tight text-zinc-50">{label}</h2>
        {children}
      </section>
    )
  }
  return (
    <section className="border-t border-white/10 py-10 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-8">
      <div className="mb-5 sm:mb-0">
        <Eyebrow>{label}</Eyebrow>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.title} className="glass rounded-2xl p-5">
          <h3 className="font-medium text-zinc-100">{item.title}</h3>
          <p className="mt-1.5 leading-relaxed text-zinc-400">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function Result({ items }: { items: string[] }) {
  return (
    <div className="glass rounded-2xl p-6 ring-1 ring-sky-300/30 ring-inset">
      <ul className="space-y-3 text-zinc-200">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className={`${MONO} flex flex-wrap gap-2 text-xs`}>
      {items.map((tech) => (
        <li
          key={tech}
          className="glass rounded-md px-2.5 py-1 text-zinc-300"
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}

export function Numbered({ items }: { items: { title?: string; text: React.ReactNode }[] }) {
  return (
    <ol className="space-y-6">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          <span className={`${MONO} mt-0.5 shrink-0 text-sm text-zinc-600`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            {item.title && <h3 className="mb-1.5 font-medium text-zinc-100">{item.title}</h3>}
            <p className="leading-relaxed text-zinc-400">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
