'use client'
import { motion } from 'motion/react'
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CreditCardIcon,
  GaugeIcon,
  GitBranchIcon,
  StarIcon,
} from 'lucide-react'
import Link from 'next/link'
import { Magnetic } from '@/components/ui/magnetic'
import { AsciiLightning } from '@/components/ui/ascii-lightning'
import { CASES, CONTACT_LINKS, EXPERIENCE, STACK } from './data'
import type { Case } from './data'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.4,
}

const MONO = 'font-[family-name:var(--font-geist-mono)]'

const CASE_ICONS = {
  card: <CreditCardIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  gauge: <GaugeIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  star: <StarIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  branch: <GitBranchIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
}

const CASE_CARD =
  'group relative flex h-full flex-col rounded-2xl bg-zinc-950/60 p-5 ring-1 ring-white/10 transition duration-300 ring-inset'

function MagneticLink({
  children,
  link,
  external,
}: {
  children: React.ReactNode
  link: string
  external?: boolean
}) {
  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={link}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-zinc-100 transition-colors duration-200 hover:border-sky-300/60 hover:text-sky-200"
      >
        {children}
      </a>
    </Magnetic>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className={`${MONO} mb-2 text-xs tracking-widest text-sky-300 uppercase`}>
      {'// '}
      {children}
    </p>
  )
}

function CaseBody({ item, index }: { item: Case; index: number }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className={`${MONO} text-[11px] tracking-widest text-zinc-500 uppercase`}>
          {String(index + 1).padStart(2, '0')}
        </span>
        {CASE_ICONS[item.icon]}
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tighter text-zinc-50">
        {item.headline}
      </p>
      <h3 className="mt-3 font-medium text-zinc-100 transition-colors group-hover:text-sky-200">
        {item.title}
      </h3>
      <p className="mt-1 text-zinc-400">{item.description}</p>
      <ul className={`${MONO} mt-auto flex flex-wrap gap-1.5 pt-4 text-[11px] text-zinc-400`}>
        {item.tags.map((tag) => (
          <li key={tag} className="rounded border border-white/10 px-1.5 py-0.5">
            {tag}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Personal() {
  return (
    <motion.main
      className="space-y-16"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="relative flex min-h-[72svh] flex-col justify-center pt-12 pb-8"
      >
        <div className="pointer-events-none absolute -top-24 bottom-0 right-[calc(50%-50vw)] left-[55%] opacity-90 [mask-image:linear-gradient(to_right,transparent,black_30%)] sm:left-[45%] sm:opacity-100">
          <AsciiLightning />
        </div>
        <SectionLabel>Артур Сагадеев · backend / mobile</SectionLabel>
        <h1 className="relative max-w-2xl text-4xl font-semibold tracking-tighter text-zinc-50 sm:text-6xl">
          Разрабатываю сложные системы. Делаю их быстрее и&nbsp;надёжнее.
        </h1>
        <p className="relative mt-6 max-w-lg text-lg text-zinc-400">
          Backend и мобильная разработка. От устранения race conditions до улучшения
          продуктовых метрик.
        </p>
        <ul className={`${MONO} relative mt-8 flex flex-wrap gap-2 text-xs`}>
          {STACK.map((tech) => (
            <li key={tech} className="glass rounded-md px-2.5 py-1 text-zinc-300">
              {tech}
            </li>
          ))}
        </ul>
        <div className="relative mt-10 flex flex-wrap items-center gap-3">
          <MagneticLink link="#cases">
            Кейсы <ArrowDownIcon className="h-4 w-4" />
          </MagneticLink>
          <MagneticLink link="#contacts">Связаться</MagneticLink>
          <MagneticLink link="/fun">
            FUN <span aria-hidden="true">✦</span>
          </MagneticLink>
        </div>
      </motion.section>

      <motion.section
        id="cases"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="glass scroll-mt-8 rounded-3xl p-5 sm:p-8"
      >
        <SectionLabel>selected work</SectionLabel>
        <h2 className="mb-6 text-2xl font-medium text-zinc-50">Кейсы</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CASES.map((item, i) =>
            item.href ? (
              <Link
                key={item.id}
                href={item.href}
                className={`${CASE_CARD} hover:shadow-[0_0_40px_-10px_rgba(120,180,255,0.4)] hover:ring-sky-300/40`}
              >
                <CaseBody item={item} index={i} />
                <ArrowUpRightIcon className="absolute right-5 bottom-5 h-4 w-4 text-zinc-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
              </Link>
            ) : (
              <div key={item.id} className={CASE_CARD}>
                <CaseBody item={item} index={i} />
              </div>
            ),
          )}
        </div>
      </motion.section>

      <motion.section
        id="experience"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="glass scroll-mt-8 rounded-3xl p-5 sm:p-8"
      >
        <SectionLabel>опыт</SectionLabel>
        <h2 className="mb-4 text-2xl font-medium text-zinc-50">Опыт и технологии</h2>
        <ul className="divide-y divide-white/10">
          {EXPERIENCE.map((job) => (
            <li
              key={job.company}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-50 transition-colors hover:text-sky-200"
                >
                  {job.company}
                </a>
                <p className="text-zinc-400">{job.description}</p>
              </div>
              <span className={`${MONO} shrink-0 text-[11px] text-zinc-500`}>{job.period}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        id="contacts"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="glass scroll-mt-8 rounded-3xl p-5 sm:p-8"
      >
        <SectionLabel>контакты</SectionLabel>
        <h2 className="mb-6 text-2xl font-medium text-zinc-50">Обсудим вашу задачу?</h2>
        <div className="flex flex-wrap items-center gap-3">
          {CONTACT_LINKS.map((link) => (
            <MagneticLink key={link.label} link={link.link} external>
              {link.label} <span aria-hidden="true">↗</span>
            </MagneticLink>
          ))}
        </div>
      </motion.section>
    </motion.main>
  )
}
