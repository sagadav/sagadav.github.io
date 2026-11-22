import type { Metadata } from 'next'
import { Block, CaseHeader, Cards, MONO, Numbered, Result, Stack } from '../ui'
import { BeforeAfterChart, BreakdownChart, CostChain } from './charts'

export const metadata: Metadata = {
  title: 'Скрытый «налог» на весь бэкенд: функция перевода — Артур Сагадеев',
  description:
    'Кейс: список чатов открывался 15 секунд. Причина оказалась не в SQL, а в функции перевода интерфейса. Ускорение в 1,9–4 раза.',
}

const SOLUTIONS = [
  {
    title: 'Словарь в памяти процесса',
    text: 'Словарь загружается один раз за запрос и хранится в памяти процесса.',
  },
  {
    title: 'Сброс кэша',
    text: 'При изменении словаря в Redis и перед каждой новой задачей фонового обработчика, потому что этот процесс живёт между задачами.',
  },
  {
    title: 'Точечное изменение',
    text: 'Вызовы функции по всему коду не менялись.',
  },
]

const RESULTS = [
  { label: 'Список чатов, 580 каналов', before: '15,3 с', after: '8,0 с' },
  { label: 'Список чатов, 227 каналов', before: '6,2 с', after: '1,5 с' },
]

export default function TranslateTaxCase() {
  return (
    <main className="pb-6">
      <CaseHeader
        eyebrow="Кейс · Mojo · Backend / производительность"
        title="Скрытый «налог» на весь бэкенд: функция перевода"
        lead={
          <>
            В мобильном приложении медленно открывался список чатов: у пользователя с 580 каналами
            ответ шёл около 15 секунд. Обычная гипотеза — тяжёлые SQL-запросы.
          </>
        }
      />

      <Block label="Расследование">
        <p className="leading-relaxed text-zinc-300">
          По логам php-fpm в Kubernetes замерил, сколько времени и памяти уходит на каждый запрос
          приложения. Затем разложил время одного запроса по частям: SQL отдельно, PHP-код
          отдельно.
        </p>
        <div className="mt-6">
          <BreakdownChart />
        </div>
        <div className="mt-8">
          <Numbered
            items={[
              {
                text: 'На 580 каналов было 2269 SQL-запросов, но в сумме они занимали 3,5 с из 15.',
              },
              {
                text: (
                  <>
                    Остальное время уходило на функцию перевода интерфейса{' '}
                    <code className={`${MONO} rounded bg-white/[0.06] px-1.5 py-0.5 text-sm text-zinc-200`}>
                      translate()
                    </code>
                    . При каждом вызове она загружала из Redis весь словарь (3686 строк, ~500 КБ) и
                    разбирала его целиком ради одной строки. Один вызов стоил 2,4–6 мс.
                  </>
                ),
              },
              {
                text: 'Время умножалось: на каждый канал приходилось 6 переводов, то есть ~13 мс на канал.',
              },
            ]}
          />
        </div>
        <div className="mt-8">
          <CostChain />
        </div>
      </Block>

      <Block label="Почему не замечали">
        <p className="leading-relaxed text-zinc-300">
          По количеству SQL-запросов и по их планам в базе проблему не видно — время уходит в PHP.
          Это «налог» на любой экран, где что-то переводится.
        </p>
      </Block>

      <Block label="Что сделал">
        <Cards items={SOLUTIONS} />
      </Block>

      <Block label="Результат">
        <BeforeAfterChart />
        <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08]">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Сценарий</th>
                <th className="px-4 py-3 text-right font-medium">Было</th>
                <th className="px-4 py-3 text-right font-medium">Стало</th>
              </tr>
            </thead>
            <tbody className={`${MONO} divide-y divide-white/[0.06] text-zinc-200`}>
              {RESULTS.map((r) => (
                <tr key={r.label}>
                  <td className="px-4 py-3 font-[family-name:var(--font-geist)]">{r.label}</td>
                  <td className="px-4 py-3 text-right text-zinc-400">{r.before}</td>
                  <td className="px-4 py-3 text-right text-zinc-50">{r.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <Result
            items={[
              'Ускорение затронуло все экраны, где выводится переведённый текст, не только чаты.',
            ]}
          />
        </div>
      </Block>

      <Block label="Стек">
        <Stack items={['PHP / Laravel', 'Redis', 'Kubernetes', 'Логи nginx / php-fpm']} />
      </Block>
    </main>
  )
}
