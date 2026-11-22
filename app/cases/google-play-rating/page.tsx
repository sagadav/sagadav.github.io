import type { Metadata } from 'next'
import { Block, CaseHeader, Stack } from '../ui'

export const metadata: Metadata = {
  title: '+1,0 к рейтингу приложения в Google Play — Артур Сагадеев',
  description: 'Кейс: рейтинг приложения в Google Play вырос благодаря опросу о рейтинге внутри приложения.',
}

export default function GooglePlayRatingCase() {
  return (
    <main className="pb-6">
      <CaseHeader
        eyebrow="Кейс · Mobile · React Native"
        title="+1,0 к рейтингу приложения в Google Play"
        lead="Рейтинг вырос благодаря внедрению опроса о рейтинге прямо в приложении."
      />

      <Block label="Что сделал">
        <p className="leading-relaxed text-zinc-300">
          Внедрил в приложение опрос о рейтинге.
        </p>
      </Block>

      <Block label="Результат">
        <figure className="glass rounded-2xl p-2">
          <a href="/img/cases/google-play-rating.png" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/cases/google-play-rating.png"
              alt="График среднего рейтинга приложения в Google Play Console за 180 дней: рост с 2,6 в начале августа до 4,4 в сентябре"
              className="w-full cursor-zoom-in rounded-xl bg-white"
            />
          </a>
          <figcaption className="px-3 pt-3 pb-1 text-sm text-zinc-500">
            Google Play Console, средний рейтинг по неделям. Сплошная линия — приложение,
            пунктир — медиана похожих приложений.
          </figcaption>
        </figure>
      </Block>

      <Block label="Стек">
        <Stack items={['React Native', 'Google Play Console']} />
      </Block>
    </main>
  )
}
