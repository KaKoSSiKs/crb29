import { useEffect, useState } from 'react'

const slides = [
  { bg: '/placeholder-bg-1.jpg', fg: '/placeholder-fg-bpla.png', label: 'БПЛА' },
  { bg: '/placeholder-bg-2.jpg', fg: '/placeholder-fg-vehicle.png', label: 'Спецтехника' },
  { bg: '/placeholder-bg-3.jpg', fg: '/placeholder-fg-server.png', label: 'Цифровые системы' },
  { bg: '/placeholder-bg-4.jpg', fg: '/placeholder-fg-mach.png', label: 'Машиностроение' },
]

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((i) => (i + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-white border-b border-[#e5ded6] pt-[90px] lg:pt-0">
      {/* Layer 0: background images (crossfade) */}
      {slides.map((_, i) => (
        <div
          key={i}
          className="absolute inset-0 z-0 transition-opacity duration-1000"
          style={{ opacity: activeIdx === i ? 1 : 0 }}
        >
          <div className="absolute inset-0 bg-gray-300" aria-hidden />
        </div>
      ))}

      {/* Layer 1: blur + color overlay */}
      <div className="absolute inset-0 z-10 backdrop-blur-sm bg-white/60" aria-hidden />

      {/* Layer 2: text + PNG в одной строке, PNG справа на одном уровне с текстом */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 py-12 lg:py-0 min-h-screen lg:min-h-0 lg:h-[calc(100vh-90px)]">

          {/* Left Column: Content */}
          <div className="flex-1 flex flex-col items-start justify-center space-y-8 text-left max-w-2xl w-full">

            {/* Badge */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-[#8b1a1a] uppercase tracking-[0.25em]">
                Инжиниринговый центр ЦРБ
              </span>
              <span className="text-sm text-[#6b5e57]">Центр развития бизнеса</span>
            </div>

            {/* Main Heading with left accent line */}
            <div className="border-l-4 border-[#8b1a1a] pl-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#3b2a24] leading-tight tracking-tight">
                Инженерные решения<br />
                <span className="text-[#8b1a1a]">федерального</span><br />
                масштаба
              </h1>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap gap-2">
              {['Машиностроение', 'БПЛА', 'Спецтехника', 'Цифровые системы'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-semibold text-[#6b5e57] bg-[#f5f1ea] border border-[#e5ded6] rounded-sm uppercase tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Tagline */}
            <p className="text-lg text-[#6b5e57] leading-relaxed max-w-xl">
              Комплексные инженерные решения для промышленности, машиностроения и цифровых систем — от концепции до серийного производства.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#directions"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#8b1a1a] hover:bg-[#6e1515] transition-all duration-300 rounded-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Направления деятельности
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-base font-medium text-[#3b2a24] hover:text-[#8b1a1a] transition-colors group"
              >
                О компании
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Compact Stats */}
            <div className="flex items-center gap-8 pt-4 border-t border-[#e5ded6] w-full">
              {[
                { value: '100+', label: 'клиентов' },
                { value: '50+', label: 'проектов' },
                { value: '10+', label: 'лет опыта' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-bold text-[#8b1a1a]">{value}</div>
                  <div className="text-xs text-[#6b5e57] uppercase tracking-wide mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: PNG на одном уровне с текстом */}
          <div className="flex-1 w-full hidden lg:flex items-center justify-center min-h-[320px] relative">
            {slides.map((s, i) => (
              <div
                key={i}
                className="absolute inset-0 flex items-center justify-center transition-opacity duration-700 pointer-events-none"
                style={{ opacity: activeIdx === i ? 1 : 0 }}
              >
                <div className="w-full max-w-md aspect-square bg-gray-400/30 rounded-sm flex items-center justify-center text-gray-400 text-sm">
                  {s.label} PNG
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide indicators (dots) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIdx(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === activeIdx ? 'bg-[#8b1a1a]' : 'bg-white/50 hover:bg-white/70'}`}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
