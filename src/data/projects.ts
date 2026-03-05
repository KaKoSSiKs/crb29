export interface Project {
  id: number
  title: string
  year: string
  description: string
  image: string
  directionId: number
}

export interface RoadmapItem {
  id: number
  year: string
  title: string
  shortLabel: string
  description: string
  result: string
  image: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Модернизация производственной линии',
    year: '2023',
    description: 'Комплексная автоматизация и внедрение цифровых систем контроля качества на машиностроительном предприятии.',
    image: '/placeholder-project-1.jpg',
    directionId: 1,
  },
  {
    id: 2,
    title: 'Разработка БПЛА для мониторинга нефтепроводов',
    year: '2024',
    description: 'Создание беспилотного комплекса с увеличенной дальностью полёта для патрулирования линейных объектов.',
    image: '/placeholder-project-2.jpg',
    directionId: 2,
  },
  {
    id: 3,
    title: 'Система защиты данных предприятия',
    year: '2023',
    description: 'Внедрение защищённого контура передачи информации на критически важных объектах ТЭК.',
    image: '/placeholder-project-3.jpg',
    directionId: 7,
  },
  {
    id: 4,
    title: 'Спецтехника для Крайнего Севера',
    year: '2022',
    description: 'Разработка уникального шасси для работы при −50°C: усиленная рама, арктическая гидравлика.',
    image: '/placeholder-project-4.jpg',
    directionId: 3,
  },
  {
    id: 5,
    title: 'Харвестерная головка ХГ-600',
    year: '2023',
    description: 'Отечественный аналог скандинавских харвестерных головок для лесозаготовки в условиях Сибири.',
    image: '/placeholder-project-5.jpg',
    directionId: 5,
  },
  {
    id: 6,
    title: 'Роевая система патрулирования',
    year: '2024',
    description: 'Децентрализованная группа из 12 БПЛА для совместного мониторинга охраняемого периметра.',
    image: '/placeholder-project-6.jpg',
    directionId: 6,
  },
  {
    id: 7,
    title: 'Аэродромный снегоуборочный агрегат',
    year: '2024',
    description: '12 единиц спецтехники для очистки ВПП на аэродромах Западной Сибири.',
    image: '/placeholder-project-7.jpg',
    directionId: 3,
  },
  {
    id: 8,
    title: 'Быстросъёмный ковш повышенного износа',
    year: '2022',
    description: 'Серия ковшей из стали HARDOX для горнодобывающей техники — срок службы увеличен втрое.',
    image: '/placeholder-project-8.jpg',
    directionId: 4,
  },
]

export const roadmapItems: RoadmapItem[] = [
  {
    id: 1,
    year: '2019',
    title: 'Первый машиностроительный заказ',
    shortLabel: '1-й проект',
    description: 'Разработка редукторного узла для горнодобывающего предприятия. Старт деятельности центра.',
    result: 'Сдан в срок',
    image: '/placeholder-roadmap-1.jpg',
  },
  {
    id: 2,
    year: '2020',
    title: 'Прототип БПЛА-разведчика',
    shortLabel: '1-й БПЛА',
    description: 'Создание первого собственного беспилотного летательного аппарата самолётного типа с дальностью 80 км.',
    result: 'Успешные испытания',
    image: '/placeholder-roadmap-2.jpg',
  },
  {
    id: 3,
    year: '2021',
    title: 'Система защиты ТЭК',
    shortLabel: '3 объекта',
    description: 'Внедрение защищённого контура обмена данными на трёх объектах топливно-энергетического комплекса.',
    result: 'Принят в эксплуатацию',
    image: '/placeholder-roadmap-3.jpg',
  },
  {
    id: 4,
    year: '2022',
    title: 'Арктическая спецтехника',
    shortLabel: '−50°C',
    description: 'Разработка шасси и надстройки для работы при экстремальных температурах для нужд нефтяников Ямала.',
    result: 'В серийном производстве',
    image: '/placeholder-roadmap-4.jpg',
  },
  {
    id: 5,
    year: '2023',
    title: 'Роевое управление',
    shortLabel: '12 агентов',
    description: 'Первый серийный образец системы роевого управления группой беспилотников — испытания на полигоне.',
    result: 'Получен патент',
    image: '/placeholder-roadmap-5.jpg',
  },
  {
    id: 6,
    year: '2024',
    title: 'Аэродромная техника',
    shortLabel: '12 объектов',
    description: 'Поставка 12 аэродромных снегоуборочных агрегатов на объекты гражданской авиации Западной Сибири.',
    result: 'Контракт выполнен',
    image: '/placeholder-roadmap-6.jpg',
  },
  {
    id: 7,
    year: '2025',
    title: 'Лесозаготовительный комплекс',
    shortLabel: 'Новое поколение',
    description: 'Запуск производства харвестерных головок нового поколения — первый отечественный аналог Ponsse.',
    result: 'В разработке',
    image: '/placeholder-roadmap-7.jpg',
  },
]
