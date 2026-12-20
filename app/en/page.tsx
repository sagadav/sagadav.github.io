'use client'
import { motion } from 'motion/react'
import {
  ArrowDownIcon,
  CreditCardIcon,
  GaugeIcon,
  GitBranchIcon,
  StarIcon,
} from 'lucide-react'
import { Magnetic } from '@/components/ui/magnetic'
import { AsciiLightning } from '@/components/ui/ascii-lightning'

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

const STACK_EN = [
  'PHP',
  'Laravel',
  'Symfony',
  'PostgreSQL / MySQL',
  'Redis',
  'React Native',
  'TypeScript',
  'AI / Automation',
]

type EnCase = {
  id: string
  headline: string
  summary: string
  details: string
  tags: string[]
  icon: 'gauge' | 'branch' | 'card' | 'star'
}

const CASES_EN: EnCase[] = [
  {
    id: 'translate-tax',
    headline: '15.3s → 3s (0.35s paginated)',
    summary: 'Accelerated a heavy mobile chat screen without breaking legacy app versions.',
    details:
      'Profiled SQL vs. PHP and caught translate() fetching a 500 KB Redis dictionary (3,686 keys) on every loop iteration — burning 7.5s in PHP invisible to SQL logs. Added per-request memoization in PHP-FPM, safe refresh in long-lived queue workers, and applied the same fix to school/student caches before rolling out pagination.',
    tags: ['Laravel', 'Redis', 'PHP-FPM', 'Performance'],
    icon: 'gauge',
  },
  {
    id: 'race-condition',
    headline: '~16,000 duplicate records fixed',
    summary: 'Eliminated concurrent grade duplicates in production without InnoDB gap locks.',
    details:
      'Built a cross-school admin audit tool to quantify and purge ~16k duplicate rows caused by concurrent writes. Closed the race condition by locking the parent record instead of a range in the grades table, preventing gap-lock contention.',
    tags: ['Laravel', 'MySQL', 'Concurrency', 'Locks'],
    icon: 'branch',
  },
  {
    id: 'online-payments',
    headline: 'In-app mobile billing',
    summary: 'Migrated web payments to React Native (iOS & Android) and unified balance math.',
    details:
      'Replaced session-bound web confirmation with polling + webhook fallback, built signed-URL WebView checkout, consolidated 7 conflicting balance formulas into one model (including delayed SBP refunds), and fixed Android TLS trust issues.',
    tags: ['Laravel', 'React Native', 'Payments', 'WebView'],
    icon: 'card',
  },
  {
    id: 'google-play-rating',
    headline: '+1.0 Google Play rating',
    summary: 'Lifted app rating from 2.6 to 4.4 (above category median).',
    details:
      'Designed and shipped a targeted in-app rating prompt flow in React Native, directly moving the 180-day store rating curve in Google Play Console.',
    tags: ['Product', 'React Native', 'Google Play'],
    icon: 'star',
  },
]

const EXPERIENCE_EN = [
  {
    company: 'Mojo Education',
    role: 'Full-Stack Backend & Mobile Engineer',
    description:
      'School management platform (web + iOS/Android): scheduling, gradebook, real-time chat, in-app billing, and AI-assisted workflows.',
    period: 'Jan 2026 — Present',
    link: 'https://mojo.education/',
  },
  {
    company: 'Mytripline',
    role: 'Backend & Mobile Developer',
    description:
      'Intercity travel platform, driver mobile app, and dispatching web system.',
    period: 'Jun 2024 — Mar 2025',
    link: 'https://drivermytripline.com/',
  },
]

const CONTACT_LINKS_EN = [
  { label: 'Telegram', link: 'https://t.me/artursagadav' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/sagadav/' },
  { label: 'GitHub', link: 'https://github.com/sagadav' },
]

const CASE_ICONS = {
  card: <CreditCardIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  gauge: <GaugeIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  star: <StarIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
  branch: <GitBranchIcon className="h-5 w-5 text-sky-300" strokeWidth={1.75} />,
}

const CASE_CARD =
  'group relative flex h-full flex-col rounded-2xl bg-zinc-950/60 p-5 ring-1 ring-white/10 transition duration-300 ring-inset hover:ring-sky-300/30'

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

export default function PersonalEn() {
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
        className="relative flex flex-col pt-20 pb-4 sm:pt-28"
      >
        <div className="pointer-events-none absolute -top-24 bottom-0 right-[calc(50%-50vw)] left-[55%] opacity-90 [mask-image:linear-gradient(to_right,transparent,black_30%)] sm:left-[45%] sm:opacity-100">
          <AsciiLightning />
        </div>
        <SectionLabel>Artur Sagadeev · backend / mobile · remote</SectionLabel>
        <h1 className="relative max-w-2xl text-4xl font-semibold tracking-tighter text-zinc-50 sm:text-6xl">
          I build production systems. Faster and more reliable.
        </h1>
        <p className="relative mt-6 max-w-xl text-lg text-zinc-400">
          Full-Stack PHP (Laravel / Symfony) &amp; React Native engineer (4+ years). From
          eliminating database race conditions to shipping in-app billing and AI automation.
        </p>
        <ul className={`${MONO} relative mt-8 flex flex-wrap gap-2 text-xs`}>
          {STACK_EN.map((tech) => (
            <li key={tech} className="glass rounded-md px-2.5 py-1 text-zinc-300">
              {tech}
            </li>
          ))}
        </ul>
        <div className="relative mt-10 flex flex-wrap items-center gap-3">
          <MagneticLink link="#cases">
            Case studies <ArrowDownIcon className="h-4 w-4" />
          </MagneticLink>
          <MagneticLink link="#contacts">Get in touch</MagneticLink>
          <MagneticLink link="https://github.com/sagadav" external>
            GitHub <span aria-hidden="true">↗</span>
          </MagneticLink>
        </div>
      </motion.section>

      <motion.section
        id="cases"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="glass scroll-mt-8 rounded-3xl p-5 sm:p-8"
      >
        <SectionLabel>selected production work</SectionLabel>
        <h2 className="mb-6 text-2xl font-medium text-zinc-50">Case Studies</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CASES_EN.map((item, i) => (
            <div key={item.id} className={CASE_CARD}>
              <div className="flex items-center justify-between gap-4">
                <span className={`${MONO} text-[11px] tracking-widest text-zinc-500 uppercase`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {CASE_ICONS[item.icon]}
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tighter text-zinc-50 transition-colors group-hover:text-sky-200">
                {item.headline}
              </h3>
              <p className="mt-2 text-sm font-medium text-zinc-200">{item.summary}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.details}</p>
              <ul className={`${MONO} mt-auto flex flex-wrap gap-1.5 pt-4 text-[11px] text-zinc-400`}>
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded border border-white/10 px-1.5 py-0.5">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="experience"
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        className="glass scroll-mt-8 rounded-3xl p-5 sm:p-8"
      >
        <SectionLabel>experience</SectionLabel>
        <h2 className="mb-4 text-2xl font-medium text-zinc-50">Work History</h2>
        <ul className="divide-y divide-white/10">
          {EXPERIENCE_EN.map((job) => (
            <li
              key={job.company}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div className="pr-4">
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-50 transition-colors hover:text-sky-200"
                >
                  {job.company}
                </a>
                <span className={`${MONO} ml-2 text-xs text-sky-300/80`}>{job.role}</span>
                <p className="mt-1 text-zinc-400">{job.description}</p>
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
        <SectionLabel>contact</SectionLabel>
        <h2 className="mb-2 text-2xl font-medium text-zinc-50">Let&apos;s talk</h2>
        <p className="mb-6 text-zinc-400">
          Open to remote full-time and contract roles (PHP / Laravel / Symfony, React Native, AI
          automation).
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {CONTACT_LINKS_EN.map((link) => (
            <MagneticLink key={link.label} link={link.link} external>
              {link.label} <span aria-hidden="true">↗</span>
            </MagneticLink>
          ))}
        </div>
      </motion.section>
    </motion.main>
  )
}
