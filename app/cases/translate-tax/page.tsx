import type { Metadata } from 'next'
import { Block, CaseHeader, MONO, Stack } from '../ui'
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

export default function TranslateTaxCase() {
  return (
    <main className="pb-6">
      <CaseHeader
        eyebrow="Кейс · Mojo · Backend / производительность"
        title="Как ускорить экран, к которому нельзя приделать пагинацию"
        lead={
          <span className="text-zinc-50">
            В мобильном приложении список чатов у админа открывался 15 секунд. На экране не было
            пагинации, а у админа бывает 300, 400, 500 чатов и больше. Добавить пагинацию несложно, но
            заработает она только в новой версии приложения. Поэтому сначала нужно было ускорить сам
            бэкенд.
          </span>
        }
      />

      <Block article label="Расследование">
        <p className="leading-relaxed">
          Разложил один запрос по частям: SQL отдельно, PHP-код отдельно.
        </p>
        <div className="mt-6">
          <BreakdownChart />
        </div>
        <p className="mt-8 leading-relaxed">
          SQL занимал целых 3,5 с, но это немного по сравнению с PHP-кодом. Тормозило что-то в самом коде.
        </p>
        <p className="mt-4 leading-relaxed">
          Оказалось, большую часть времени съедала функция перевода интерфейса {code('translate()')}. При
          каждом вызове она загружала из Redis весь словарь (3686 строк, ~500 КБ) и разбирала его целиком
          ради одной строки.
        </p>
        <p className="mt-4 leading-relaxed">
          На один чат приходится 6 переводов. На 580 чатов при ~2 мс за вызов набегало 7,5 с.
        </p>
        <div className="mt-8">
          <CostChain />
        </div>
        <p className="mt-6 leading-relaxed">
          По сути, это «налог» на любой экран, где что-то переводится. По количеству SQL-запросов и их
          планам его не видно: время уходит в PHP, а не в базу.
        </p>
      </Block>

      <Block article label="Что сделал">
        <ol className="list-decimal space-y-3 pl-6 leading-relaxed marker:text-zinc-400">
          {SOLUTIONS.map((item) => (
            <li key={item.title}>
              <span className="font-medium">{item.title}.</span> {item.text}
            </li>
          ))}
        </ol>
        <p className="mt-6 leading-relaxed">
          Результат: 15,3 → 8,0 с. Ускорились все экраны, где выводится переведённый текст, не только
          чаты.
        </p>
      </Block>

      <Block article label="Та же болезнь у справочников">
        <p className="leading-relaxed">
          С коллегами пошли дальше: неоптимизированной была не только эта функция. Справочники
          сотрудников, учеников и настроек школы хранились в Redis так же, одним большим блоком, и
          читались в циклах. Тот же приём сократил время ещё на ~2 с. Вместе с другими правками полный
          список почти на 700 чатов сейчас строится за ~3 с, и это работает в любой версии приложения,
          без пагинации.
        </p>
      </Block>

      <Block article label="И только потом пагинация">
        <p className="leading-relaxed">
          В новой версии приложения список приходит порциями по 30 чатов. Первый экран открывается за
          0,35 с.
        </p>
      </Block>

      <Block article label="Результат">
        <StagesChart />
      </Block>

      <Block article label="Стек">
        <Stack items={['PHP / Laravel', 'Redis', 'Kubernetes', 'Логи nginx / php-fpm']} />
      </Block>
    </main>
  )
}
