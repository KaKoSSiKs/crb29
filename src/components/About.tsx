import { useRef, useEffect, useState } from 'react'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 lg:py-32 bg-surface transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-text mb-12 relative inline-block">
          О нас
          <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
        </h2>
        
        <div className="text-lg lg:text-xl text-textSecondary leading-relaxed space-y-8 text-justify lg:text-center">
          <p>
            Инжиниринговый центр ЦРБ — ведущая инженерная компания федерального уровня, специализирующаяся на комплексной разработке, производстве и цифровизации в ключевых отраслях промышленности: машиностроении, беспилотных авиационных системах и специальной технике.
          </p>
          <p>
            Мы объединяем передовые конструкторские компетенции, многолетний опыт серийного производства и современные цифровые инструменты для реализации масштабных проектов полного цикла — от концептуального проектирования до создания опытных образцов и запуска в серию.
          </p>
          <p>
            Наши ключевые направления включают разработку инновационных решений для машиностроения, создание БПЛА и роевых систем управления, модернизацию коммунальной и аэродромной техники, а также внедрение интеллектуальных технологий защиты данных.
          </p>
        </div>
      </div>
    </section>
  )
}
