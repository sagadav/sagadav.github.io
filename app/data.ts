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
  description: string
  tags: string[]
  icon: 'card' | 'gauge' | 'star' | 'branch'
  href?: string
}

export const CASES: Case[] = [
  {
    id: 'translate-tax',
    headline: '15 с → 3 с',
    description: 'Как ускорил экран, к которому нельзя было сразу приделать пагинацию.',
    tags: ['Mojo', 'Backend', 'Laravel', 'Redis', 'Performance'],
    icon: 'gauge',
    href: '/cases/translate-tax',
  },
  {
    id: 'race-condition',
    headline: 'Как 16 000 дублей оценок появились из-за конкурентных запросов',
    description:
      'Как обнаружил проблему конкурентных запросов и устранил её с помощью блокировок.',
    tags: ['Mojo', 'Backend', 'Laravel', 'Concurrency'],
    icon: 'branch',
    href: '/cases/race-condition',
  },
  {
    id: 'google-play-rating',
    headline: '+1,0 к рейтингу Google Play',
    description: 'Как встроенный запрос оценки повлиял на продуктовую метрику.',
    tags: ['Продукт', 'Mobile', 'React Native'],
    icon: 'star',
    href: '/cases/google-play-rating',
  },
  {
    id: 'online-payments',
    headline: 'Оплата внутри приложения',
    description:
      'Перенос платежей из веба в мобильное приложение и унификация расчёта баланса.',
    tags: ['Mojo', 'Mobile', 'Backend', 'ЮKassa'],
    icon: 'card',
    href: '/cases/online-payments',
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
    title: 'Морзе PCB — телеграфная карточка',
    description:
      'Интерактивный эмулятор платы с деревом Морзе: пробел как ключ, зелёные точки и красные тире.',
    link: '/fun/morse/',
  },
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
