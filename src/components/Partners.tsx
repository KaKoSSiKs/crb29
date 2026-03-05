import { partners } from '../data/partners'

export function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-32 bg-white border-y border-[#e5ded6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-text mb-12 lg:mb-16 text-center">
          Наши партнеры
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 items-center justify-items-center">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="w-full h-24 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 transform hover:scale-105 cursor-pointer bg-white rounded-sm border border-accentMuted/50 p-4"
              title={partner.name}
            >
              <div className="text-center text-sm font-medium text-gray-400">
                {partner.name} Logo
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
