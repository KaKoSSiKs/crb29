export function ProductionCapabilities() {
  const capabilities = [
    {
      title: 'Конструкторская разработка',
      description: 'Полный цикл проектирования изделий любой сложности с использованием современных CAD/CAE систем.'
    },
    {
      title: 'Прототипирование',
      description: 'Быстрое создание опытных образцов для проверки собираемости и функциональности изделий.'
    },
    {
      title: 'Производство',
      description: 'Собственные производственные мощности для мелкосерийного выпуска и кооперация с партнерами для крупных серий.'
    },
    {
      title: 'Цифровые системы управления',
      description: 'Разработка и внедрение АСУ ТП, SCADA и встроенных систем управления для оборудования.'
    },
    {
      title: 'Интеграция БПЛА',
      description: 'Адаптация беспилотных платформ под задачи заказчика, установка полезной нагрузки и настройка ПО.'
    },
    {
      title: 'Разработка интеллектуальных систем',
      description: 'Создание алгоритмов компьютерного зрения, машинного обучения и искусственного интеллекта.'
    }
  ]

  return (
    <section id="capabilities" className="py-20 lg:py-32 bg-[#f5f1ea] border-y border-[#e5ded6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-text mb-12 lg:mb-16 text-center">
          Производственные возможности
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 lg:gap-y-16">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent font-bold text-xl">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-text mb-3">
                  {cap.title}
                </h3>
                <p className="text-textSecondary leading-relaxed">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
