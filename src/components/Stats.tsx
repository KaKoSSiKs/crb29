import { Counter } from './Counter'

export function Stats() {
  return (
    <section id="stats" className="py-16 lg:py-24 bg-[#f5f1ea] border-y border-[#e5ded6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <Counter value={100} suffix="+" label="Довольных клиентов" />
          <Counter value={50} suffix="+" label="Реализованных проектов" />
          <Counter value={15} suffix="+" label="Инженерных направлений" />
          <Counter value={10} suffix="+" label="Лет опыта" />
        </div>
      </div>
    </section>
  )
}
