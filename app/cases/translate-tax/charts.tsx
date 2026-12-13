'use client'
import { useState } from 'react'

const MONO = 'font-[family-name:var(--font-geist-mono)]'

// validated on the dark surface (dataviz validate_palette.js, --mode dark)
const C = {
  before: '#d97706',
  after: '#059669',
  sql: '#0284c7',
  php: '#9333ea',
}

const fmt = (n: number, digits = 1) =>
  n.toLocaleString('ru-RU', { minimumFractionDigits: digits, maximumFractionDigits: digits })

function Frame({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <figure className="glass rounded-2xl p-5 sm:p-6">
      <figcaption className="mb-5">
        <p className="font-medium text-zinc-100">{title}</p>
        {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
      </figcaption>
      {children}
    </figure>
  )
}

const STAGES = [
  { label: 'Исходно', note: 'весь список, 580 каналов', value: 15.3, digits: 1 },
  { label: 'Фикс translate()', note: 'весь список, 580 каналов', value: 8.0, digits: 1 },
  { label: 'Справочники и мелкие правки', note: 'весь список, старые версии МП, 668 каналов', value: 2.8, digits: 1 },
  { label: 'Пагинация', note: 'первые 30 каналов, новая версия МП', value: 0.35, digits: 2 },
]
const MAX = 16
const TICKS = [0, 4, 8, 12, 16]

export function StagesChart() {
  const [hover, setHover] = useState<number | null>(null)
  const first = STAGES[0].value

  return (
    <Frame title="Время ответа списка чатов по шагам" subtitle="Секунды, меньше — лучше. Один и тот же администратор">
      <div className="relative">
        {/* grid */}
        <div className="pointer-events-none absolute inset-y-0 right-14 left-0 sm:left-44">
          {TICKS.map((t) => (
            <span
              key={t}
              className="absolute inset-y-0 border-l border-white/[0.06]"
              style={{ left: `${(t / MAX) * 100}%` }}
            />
          ))}
        </div>

        <div className="relative space-y-4">
          {STAGES.map((s, i) => (
            <div
              key={s.label}
              className="relative sm:flex sm:items-center"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              tabIndex={0}
              aria-label={`${s.label}: ${fmt(s.value, s.digits)} с, ${s.note}`}
            >
              <p className="mb-2 text-sm text-zinc-300 sm:mb-0 sm:w-44 sm:shrink-0 sm:pr-3">{s.label}</p>
              <div
                className={`flex flex-1 items-center gap-2 py-1 pr-14 transition-opacity ${hover !== null && hover !== i ? 'opacity-40' : ''}`}
              >
                <div
                  className="h-5 min-w-[3px] shrink-0 rounded-r"
                  style={{ width: `${(s.value / MAX) * 100}%`, background: i === 0 ? C.before : C.after }}
                />
                <span className={`${MONO} text-xs whitespace-nowrap text-zinc-300`}>{fmt(s.value, s.digits)} с</span>
              </div>
              {hover === i && (
                <div
                  className={`${MONO} absolute right-0 bottom-full z-10 mb-1 rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 shadow-xl`}
                >
                  <p className="text-zinc-100">{s.label}</p>
                  <p>{s.note}</p>
                  {i > 0 && <p className="text-zinc-400">быстрее исходного в {fmt(first / s.value)} раза</p>}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* axis */}
        <div className={`${MONO} relative mt-3 mr-14 h-4 text-[11px] text-zinc-600 sm:ml-44`}>
          {TICKS.map((t) => (
            <span
              key={t}
              className="absolute -translate-x-1/2 first:translate-x-0"
              style={{ left: `${(t / MAX) * 100}%` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  )
}

const TOTAL = 15.3
const PARTS = [
  { key: 'sql', label: 'SQL — 2269 запросов', value: 3.5, color: C.sql },
  { key: 'php', label: 'PHP-код, в основном translate()', value: TOTAL - 3.5, color: C.php },
]

export function BreakdownChart() {
  const [hover, setHover] = useState<string | null>(null)

  return (
    <Frame
      title="Из чего состоят 15,3 секунды"
      subtitle="Один запрос списка чатов, пользователь с 580 каналами"
    >
      <div className="flex h-10 gap-0.5">
        {PARTS.map((p, i) => (
          <div
            key={p.key}
            className={`relative h-full transition-opacity ${i === 0 ? 'rounded-l' : ''} ${i === PARTS.length - 1 ? 'rounded-r' : ''} ${hover && hover !== p.key ? 'opacity-40' : ''}`}
            style={{ width: `${(p.value / TOTAL) * 100}%`, background: p.color }}
            onMouseEnter={() => setHover(p.key)}
            onMouseLeave={() => setHover(null)}
          >
            {hover === p.key && (
              <div
                className={`${MONO} absolute bottom-full left-0 z-10 mb-2 rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs whitespace-nowrap text-zinc-300 shadow-xl`}
              >
                {p.label}: {fmt(p.value)} с · {Math.round((p.value / TOTAL) * 100)}%
              </div>
            )}
          </div>
        ))}
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {PARTS.map((p) => (
          <li key={p.key} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: p.color }} />
            <div>
              <p className={`${MONO} text-lg text-zinc-50`}>
                {fmt(p.value)} с{' '}
                <span className="text-sm text-zinc-500">
                  {Math.round((p.value / TOTAL) * 100)}%
                </span>
              </p>
              <p className="text-sm text-zinc-400">{p.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

const CHAIN = [
  { value: '~2 мс', label: 'один вызов translate()' },
  { op: '×' },
  { value: '6', label: 'переводов на канал' },
  { op: '≈' },
  { value: '13 мс', label: 'на канал' },
  { op: '×' },
  { value: '580', label: 'каналов' },
  { op: '≈' },
  { value: '7,5 с', label: 'на один экран', accent: true },
]

export function CostChain() {
  return (
    <Frame title="Как копилось время" subtitle="Каждый вызов загружал из Redis весь словарь: 3686 строк, ~500 КБ">
      <div className="flex flex-wrap items-center gap-2">
        {CHAIN.map((item, i) =>
          'op' in item ? (
            <span key={i} className={`${MONO} px-1 text-lg text-zinc-600`}>
              {item.op}
            </span>
          ) : (
            <div
              key={i}
              className={`rounded-xl border px-3.5 py-2.5 ${item.accent ? 'border-sky-300/40 bg-sky-300/[0.06]' : 'border-white/[0.08] bg-white/[0.02]'}`}
            >
              <p className={`${MONO} text-base text-zinc-50`}>{item.value}</p>
              <p className="text-xs text-zinc-500">{item.label}</p>
            </div>
          ),
        )}
      </div>
    </Frame>
  )
}
