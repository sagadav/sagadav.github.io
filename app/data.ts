export type Project = {
  name: string
  description: string
  link: string
  video?: string
  id: string,
  images?: string[],
  // phone screenshots: thumbnail shows a row, carousel fits by height
  portrait?: boolean,
  tags?: string[],
}

export type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
  date: string
  readingTime: string
}

type FunLink = {
  title: string
  description: string
  link: string
}

type SocialLink = {
  label: string
  link: string
}

export const STACK = ['PHP', 'Laravel', 'Symfony', 'PostgreSQL', 'React Native']

export type Case = {
  id: string
  headline: string
  title: string
  description: string
  tags: string[]
  icon: 'card' | 'gauge' | 'star' | 'branch'
  href?: string
}

export const CASES: Case[] = [
  {
    id: 'online-payments',
    headline: 'Оплата в приложении',
    title: 'Онлайн-оплата в мобильном приложении школьной платформы',
    description:
      'Перенёс оплату кружков и питания из веба в приложение на iOS и Android, свёл расчёт баланса к одной модели и починил оплату через банки с сертификатами Минцифры.',
    tags: ['Mojo', 'Mobile', 'Backend', 'ЮKassa'],
    icon: 'card',
    href: '/cases/online-payments',
  },
  {
    id: 'translate-tax',
    headline: '15,3 → 8,0 с',
    title: 'Скрытый «налог» на весь бэкенд: функция перевода',
    description:
      'Список чатов открывался 15 секунд. Виноваты оказались не SQL-запросы, а функция перевода, которая на каждый вызов грузила весь словарь из Redis.',
    tags: ['Mojo', 'Backend', 'Laravel', 'Redis', 'Performance'],
    icon: 'gauge',
    href: '/cases/translate-tax',
  },
  {
    id: 'google-play-rating',
    headline: '+1,0',
    title: 'К рейтингу приложения в Google Play',
    description: 'Рейтинг вырос благодаря внедрению опроса о рейтинге прямо в приложении.',
    tags: ['Продукт', 'Mobile', 'React Native'],
    icon: 'star',
    href: '/cases/google-play-rating',
  },
  {
    id: 'race-condition',
    headline: 'Race condition',
    title: 'Как решили проблему конкурентных запросов',
    description:
      'Оценки дублировались из-за одновременных запросов. Вычистил около 16 тысяч дублей и закрыл гонку блокировкой.',
    tags: ['Mojo', 'Backend', 'Laravel', 'Concurrency'],
    icon: 'branch',
    href: '/cases/race-condition',
  },
]

export type Experience = {
  company: string
  description: string
  period: string
  link: string
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'Mojo',
    description: 'Платформа для управления школой',
    period: 'янв 2026 — сейчас',
    link: 'https://mojo.education/',
  },
  {
    company: 'Mytripline',
    description: 'Сервис междугородних поездок и приложение для водителей',
    period: 'июнь 2024 — март 2025',
    link: 'https://drivermytripline.com/',
  },
]

export const PROJECTS: Project[] = [
  {
    name: 'Mytripline & Mytripliner',
    description:
      'Доработка сайта междугородних путешествий, приложения и сайта для водителей, сайта диспатчинга.',
    link: 'https://pro.motion-primitives.com/',
    video:
      '/test.mp4',
    id: 'project1',
    images: [
      '/img/Screenshot_3.png',
      '/img/Screenshot_1.png',
    ],
    tags: ['Мобильное приложение', 'Веб', '2024–2025'],
  },
  {
    name: 'Mojo — mojo.education',
    description:
      'Платформа для управления школой: расписание, журнал, домашние задания, чат и платные услуги.',
    link: 'https://mojo.education/',
    id: 'mojo',
    images: [1, 2, 3, 4, 5, 6, 7].map((n) => `/img/mojo/${n}.webp`),
    portrait: true,
    tags: ['Мобильное приложение', 'Веб', 'янв 2026 — сейчас'],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'ASCII-молния на canvas без библиотек',
    description:
      'Как устроена гроза на главной: дизеринг точками, генерация разряда и таймлайн вспышки.',
    link: '/blog/ascii-lightning',
    uid: 'ascii-lightning',
    date: '19 октября 2026',
    readingTime: '5 мин',
  },
]

export const FUN_LINKS: FunLink[] = [
  {
    title: 'Индексная — лаборатория индексов',
    description: 'Создавай индексы и наблюдай, как база находит строки в таблице и B+tree.',
    link: '/fun/index-lab',
  },
  {
    title: 'Песочница с бомбами',
    description: 'Физическая игрушка: взрывай песок и блоки, бомбы детонируют цепочкой.',
    link: '/fun/pesochnica',
  },
  {
    title: 'Кружки из ТГ',
    description: 'Видеосообщения из Telegram.',
    link: '/krugi',
  },
  {
    title: 'Полгода целей',
    description: 'Дашборд целей на полгода: прогресс по неделям.',
    link: '/polgoda-celej',
  },
]

// newest first
export const VIDEO_NOTES: string[] = ['/krugi/1.mp4']

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/sagadav',
  },
  {
    label: 'Telegram',
    link: 'https://t.me/artursagadav',
  },
]

export const CONTACT_LINKS: SocialLink[] = [
  {
    label: 'Telegram',
    link: 'https://t.me/artursagadav',
  },
  {
    label: 'GitHub',
    link: 'https://github.com/sagadav',
  },
]
