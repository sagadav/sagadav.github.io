import type { Metadata } from 'next'
import { Block, CaseHeader, Cards, MONO, Numbered, Result, Stack } from '../ui'
import { BreakdownChart, CostChain, StagesChart } from './charts'

export const metadata: Metadata = {
  title: 'Как ускорить экран, к которому нельзя приделать пагинацию — Артур Сагадеев',
  description:
    'Кейс: список чатов открывался 15 секунд, а пагинация помогла бы только новой версии приложения. Сначала ускорил бэкенд: 15,3 → ~3 с для всех версий и 0,35 с для новой.',
}

const code = (text: string) => (
  <code className={`${MONO} rounded bg-white/[0.06] px-1.5 py-0.5 text-sm text-zinc-200`}>{text}</code>
)

const SOLUTIONS = [
  {
    title: 'Один раз за запрос',
    text: 'Словарь кладётся в статическую переменную функции: первый вызов за запрос читает его из Redis, остальные берут из памяти. В PHP-FPM следующий запрос начинает с чистого листа.',
  },
  {
    title: 'Воркер очереди',
    text: 'Он выполняет задачи часами в одном процессе, поэтому перед каждой задачей перечитывает словарь. Иначе после правки переводов уведомления уходили бы со старым текстом.',
  },
  {
    title: 'Точечное изменение',
    text: 'Вызовы функции по всему коду не менялись.',
  },
]

const RESULTS = [
  { label: 'Исходно, весь список (580 чатов)', value: '15,3 с' },
  { label: 'После фикса translate()', value: '8,0 с' },
  { label: 'Сейчас, весь список, любая версия приложения (668 чатов)', value: '~2,8 с' },
  { label: 'Сейчас, первый экран, новая версия с пагинацией', value: '0,35 с' },
]

export default function TranslateTaxCase() {
  return (
    <main className="pb-6">
      <CaseHeader
        eyebrow="Кейс · Mojo · Backend / производительность"
        title="Как ускорить экран, к которому нельзя приделать пагинацию"
        lead={
          <>
            В мобильном приложении список чатов у админа открывался 15 секунд. На экране не было
            пагинации, а у админа бывает 300, 400, 500 чатов и больше. Добавить пагинацию несложно, но
            заработает она только в новой версии приложения. Поэтому сначала нужно было ускорить сам
            бэкенд.
          </>
        }
      />

      <Block article label="Расследование">
        <p className="leading-relaxed text-zinc-300">
          Разложил один запрос по частям: SQL отдельно, PHP-код отдельно.
        </p>
        <div className="mt-6">
          <BreakdownChart />
        </div>
        <div className="mt-8">
          <Numbered
            items={[
              {
                text: 'SQL занимал целых 3,5 с, но это немного по сравнению с PHP-кодом. Тормозило что-то в самом коде.',
              },
              {
                text: (
                  <>
                    Оказалось, большую часть времени съедала функция перевода интерфейса {code('translate()')}.
                    При каждом вызове она загружала из Redis весь словарь (3686 строк, ~500 КБ) и разбирала
                    его целиком ради одной строки.
                  </>
                ),
              },
              {
                text: 'На один чат приходится 6 переводов. На 580 чатов при ~2 мс за вызов набегало 7,5 с.',
              },
            ]}
          />
        </div>
        <div className="mt-8">
          <CostChain />
        </div>
        <p className="mt-6 leading-relaxed text-zinc-300">
          По сути, это «налог» на любой экран, где что-то переводится. По количеству SQL-запросов и их
          планам его не видно: время уходит в PHP, а не в базу.
        </p>
      </Block>

      <Block article label="Что сделал">
        <Cards items={SOLUTIONS} />
        <p className="mt-6 leading-relaxed text-zinc-300">
          Результат: 15,3 → 8,0 с. Ускорились все экраны, где выводится переведённый текст, не только
          чаты.
        </p>
      </Block>

      <Block article label="Та же болезнь у справочников">
        <p className="leading-relaxed text-zinc-300">
          С коллегами пошли дальше: неоптимизированной была не только эта функция. Справочники
          сотрудников, учеников и настроек школы хранились в Redis так же, одним большим блоком, и
          читались в циклах. Тот же приём сократил время ещё на ~2 с. Вместе с другими правками полный
          список почти на 700 чатов сейчас строится за ~3 с, и это работает в любой версии приложения,
          без пагинации.
        </p>
      </Block>

      <Block article label="И только потом пагинация">
        <p className="leading-relaxed text-zinc-300">
          В новой версии приложения список приходит порциями по 30 чатов. Первый экран открывается за
          0,35 с.
        </p>
      </Block>

      <Block article label="Результат">
        <StagesChart />
        <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08]">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Сценарий</th>
                <th className="px-4 py-3 text-right font-medium">Время</th>
              </tr>
            </thead>
            <tbody className={`${MONO} divide-y divide-white/[0.06] text-zinc-200`}>
              {RESULTS.map((r) => (
                <tr key={r.label}>
                  <td className="px-4 py-3 font-[family-name:var(--font-geist)]">{r.label}</td>
                  <td className="px-4 py-3 text-right text-zinc-50">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <Result
            items={[
              'Старые версии приложения: 15 с → ~3 с без единой правки на клиенте.',
              'Новая версия: 15 с → 0,35 с.',
            ]}
          />
        </div>
      </Block>

      <Block article label="Стек">
        <Stack items={['PHP / Laravel', 'Redis', 'Kubernetes', 'Логи nginx / php-fpm']} />
      </Block>
    </main>
  )
}
