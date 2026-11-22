import type { Metadata } from 'next'
import { Block, CaseHeader, MONO, Numbered, Stack } from '../ui'

export const metadata: Metadata = {
  title: 'Как 16 000 дублей оценок появились из-за конкурентных запросов — Артур Сагадеев',
  description:
    'Кейс: оценки дублировались из-за одновременных запросов. Нашёл и удалил около 16 тысяч дублей и закрыл гонку блокировкой родительской записи.',
}

export default function RaceConditionCase() {
  return (
    <main className="pb-6">
      <CaseHeader
        eyebrow="Кейс · Mojo · Backend / Concurrency"
        title="Как 16 000 дублей оценок появились из-за конкурентных запросов"
        lead="Заметил, что оценки в системе дублируются: два одновременных запроса успевали записать одну и ту же оценку дважды."
      />

      <Block label="Что сделал">
        <Numbered
          items={[
            {
              title: 'Посчитал масштаб',
              text: 'Сделал в админке список дублей по всем школам, чтобы видеть, сколько их вообще, и удалить централизованно. Так вычистил около 16 тысяч дублей.',
            },
            {
              title: 'Закрыл гонку',
              text: 'Добавил блокировку на родительскую таблицу, чтобы два запроса не проходили одновременно. Блокировка именно родительской записи, а не диапазона в таблице оценок, позволила избежать gap lock.',
            },
          ]}
        />
      </Block>

      <Block label="Результат">
        <div className="glass rounded-2xl p-6 ring-1 ring-sky-300/30 ring-inset">
          <p className={`${MONO} text-4xl tracking-tight text-zinc-50`}>≈16 000</p>
          <p className="mt-1 text-zinc-400">дублей оценок удалено</p>
          <p className="mt-5 text-zinc-200">Новые дубли больше не появляются.</p>
        </div>
      </Block>

      <Block label="Стек">
        <Stack items={['PHP / Laravel', 'MySQL', 'Блокировки', 'Админка']} />
      </Block>
    </main>
  )
}
