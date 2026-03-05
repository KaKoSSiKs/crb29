import { useRef, useEffect, useState } from 'react'
import { directions } from '../data/directions'
import type { Direction } from '../data/directions'
import { DirectionModal } from './DirectionModal'

export function Directions() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [selected, setSelected] = useState<Direction | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <section
        id="directions"
        ref={ref}
        className={`py-20 lg:py-32 bg-[#f5f1ea] transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#3b2a24] mb-12 lg:mb-16 text-center">
            Направления деятельности
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {directions.map((d) => (
              <article
                key={d.id}
                className="group bg-white rounded-sm border border-[#e5ded6] overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative flex flex-col h-full"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gray-200 w-full flex items-center justify-center text-gray-400 font-medium relative overflow-hidden">
                  <div className="text-center z-10">
                    <svg className="w-8 h-8 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm">Фото направления</span>
                  </div>
                  <div className="absolute inset-0 bg-[#8b1a1a] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#3b2a24] mb-4 group-hover:text-[#8b1a1a] transition-colors">
                    {d.title}
                  </h3>
                  <p className="text-[#6b5e57] mb-6 leading-relaxed flex-grow">
                    {d.description}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {d.competencies.map((comp, idx) => (
                      <li key={idx} className="flex items-start text-sm text-[#6b5e57]">
                        <span className="w-1.5 h-1.5 bg-[#8b1a1a] rounded-full mt-1.5 mr-2 flex-shrink-0" />
                        {comp}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelected(d)}
                    className="inline-flex items-center text-[#8b1a1a] font-medium hover:text-[#8b1a1a]/80 transition-colors mt-auto group-hover:underline cursor-pointer"
                  >
                    Подробнее
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#8b1a1a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <DirectionModal direction={selected} onClose={() => setSelected(null)} />
    </>
  )
}
