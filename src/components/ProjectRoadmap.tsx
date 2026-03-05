import { useEffect, useRef, useState } from 'react'
import { roadmapItems } from '../data/projects'

export function ProjectRoadmap() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<SVGLineElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <section
        id="roadmap"
        ref={sectionRef}
        className="relative py-20 lg:py-32 bg-white border-y border-[#e5ded6] overflow-hidden"
      >
        {/* Декоративная вертикальная линия слева */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[#e5ded6] hidden lg:block" aria-hidden />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-24">
            <p className="text-xs font-bold text-[#8b1a1a] uppercase tracking-[0.3em] mb-3">
              Инжиниринговый центр ЦРБ
            </p>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#3b2a24] tracking-tight uppercase">
              Результаты работы
            </h2>
            {/* Двойная линия под заголовком */}
            <div className="flex flex-col items-center gap-1 mt-6">
              <div className="w-16 h-1 bg-[#8b1a1a]" />
              <div className="w-12 h-0.5 bg-[#8b1a1a]/60" />
            </div>
          </div>

          {/* Desktop: grid — одна колонка = один проект, подписи строго у своей точки */}
          <div
            className="hidden md:block"
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${roadmapItems.length}, 1fr)`,
              gridTemplateRows: 'auto 48px auto',
              gap: 0,
            }}
          >
            {/* Row 0: подписи над точкой (чётные + последняя — текущий проект) */}
            {roadmapItems.map((item, idx) => {
              const labelAbove = idx % 2 === 0 || idx === roadmapItems.length - 1
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center justify-end px-1"
                  style={{
                    gridColumn: idx + 1,
                    gridRow: 1,
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(10px)',
                    transition: `opacity 0.5s ease ${0.3 + idx * 0.12}s, transform 0.5s ease ${0.3 + idx * 0.12}s`,
                  }}
                >
                  {labelAbove && (
                    <>
                      <p className="text-base lg:text-lg font-bold text-[#8b1a1a] text-center leading-tight max-w-[100px]">
                        {item.shortLabel}
                      </p>
                      <p className="text-xs font-bold text-[#3b2a24] text-center mt-1 leading-snug max-w-[100px]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6b5e57] text-center mt-0.5 max-w-[100px]">
                        {item.year}
                      </p>
                      <div className="w-px h-3 bg-[#e5ded6] shrink-0 mt-1" />
                    </>
                  )}
                </div>
              )
            })}

            {/* Row 1: линия + точки (каждая точка в своей колонке) */}
            <div
              className="relative flex items-center col-span-full"
              style={{ gridRow: 2 }}
            >
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#e5ded6" strokeWidth="2" />
                <line
                  ref={lineRef}
                  x1="0"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  stroke="#8b1a1a"
                  strokeWidth="2"
                  strokeDasharray="100%"
                  style={{
                    strokeDashoffset: visible ? '0' : '100%',
                    transition: 'stroke-dashoffset 1.4s ease-in-out',
                  }}
                />
              </svg>
              <div className="relative flex w-full">
                {roadmapItems.map((item, idx) => {
                  const isLast = idx === roadmapItems.length - 1
                  return (
                    <div key={item.id} className="flex-1 flex justify-center items-center">
                      <span
                        role="presentation"
                        className={`relative rounded-full bg-white border-2 border-[#8b1a1a] hover:bg-[#8b1a1a] hover:scale-110 transition-all duration-200 z-10 cursor-default group/dot flex items-center justify-center ${
                          isLast ? 'w-12 h-12 lg:w-14 lg:h-14' : 'w-4 h-4 flex-shrink-0'
                        }`}
                        style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'scale(1)' : 'scale(0)',
                        transition: `opacity 0.4s ease ${0.5 + idx * 0.12}s, transform 0.4s ease ${0.5 + idx * 0.12}s`,
                      }}
                      aria-label={`Проект ${item.year}: ${item.title}`}
                    >
                      {isLast ? (
                        <span className="text-sm lg:text-base font-bold text-[#8b1a1a] group-hover/dot:text-white transition-colors">
                          {item.year}
                        </span>
                      ) : (
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#3b2a24] text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover/dot:opacity-100 transition-opacity pointer-events-none z-20">
                          {item.year}
                        </span>
                      )}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Row 2: подписи под точкой (только нечётные, кроме последнего) */}
            {roadmapItems.map((item, idx) => {
              const labelBelow = idx % 2 === 1 && idx !== roadmapItems.length - 1
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center justify-start px-1"
                  style={{
                    gridColumn: idx + 1,
                    gridRow: 3,
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(-10px)',
                    transition: `opacity 0.5s ease ${0.3 + idx * 0.12}s, transform 0.5s ease ${0.3 + idx * 0.12}s`,
                  }}
                >
                  {labelBelow && (
                    <>
                      <div className="w-px h-3 bg-[#e5ded6] shrink-0 mb-1" />
                      <p className="text-base lg:text-lg font-bold text-[#8b1a1a] text-center leading-tight max-w-[100px]">
                        {item.shortLabel}
                      </p>
                      <p className="text-xs font-bold text-[#3b2a24] text-center mt-1 leading-snug max-w-[100px]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6b5e57] text-center mt-0.5 max-w-[100px]">
                        {item.year}
                      </p>
                    </>
                  )}
                </div>
              )
            })}
          </div>

          {/* Mobile Vertical Timeline — line and dots on same vertical axis */}
          <div className="md:hidden relative pl-10">
            {/* Single vertical line aligned with dot centers */}
            <div
              className="absolute left-[10px] top-0 bottom-0 w-0.5 bg-[#8b1a1a] origin-top"
              style={{
                height: visible ? '100%' : '0%',
                transition: 'height 1.4s ease-in-out',
              }}
            />

            <div className="space-y-8">
              {roadmapItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="relative"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(-12px)',
                    transition: `opacity 0.5s ease ${0.3 + idx * 0.15}s, transform 0.5s ease ${0.3 + idx * 0.15}s`,
                  }}
                >
                  {/* Dot — centered on line at 10px */}
                  <span
                    role="presentation"
                    className="absolute left-[10px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#8b1a1a] hover:bg-[#8b1a1a] hover:scale-110 transition-all duration-200 -translate-x-1/2 z-10 cursor-default"
                  />

                  <div className="ml-5 bg-white border border-[#e5ded6] rounded-sm p-4 hover:border-[#8b1a1a]/40 hover:shadow-md transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-white bg-[#8b1a1a] px-2 py-0.5 rounded-sm">{item.year}</span>
                      <span className="text-sm font-semibold text-[#8b1a1a]">{item.shortLabel}</span>
                    </div>
                    <p className="font-bold text-[#3b2a24] text-sm">{item.title}</p>
                    <p className="text-xs text-[#6b5e57] mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
