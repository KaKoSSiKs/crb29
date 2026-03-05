import { useRef, useEffect, useState } from 'react'

export function Contacts() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Заглушка: без бэкенда просто сбрасываем форму
    const form = e.currentTarget
    form.reset()
    alert('Сообщение отправлено!')
  }

  return (
    <section
      id="contacts"
      ref={ref}
      className={`py-20 lg:py-32 bg-[#f5f1ea] transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-text mb-12 lg:mb-16 text-center">
          Связаться с нами
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Form */}
          <div className="bg-white p-8 lg:p-12 rounded-sm shadow-sm border border-accentMuted">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-textSecondary mb-2">Ваше имя</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-sm bg-[#f5f1ea] border border-[#e5ded6] text-text placeholder-[#6b5e57]/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  placeholder="Иван Иванов"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-textSecondary mb-2">Телефон</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-sm bg-[#f5f1ea] border border-[#e5ded6] text-text placeholder-[#6b5e57]/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="+7 (999) 000-00-00"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-textSecondary mb-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-sm bg-[#f5f1ea] border border-[#e5ded6] text-text placeholder-[#6b5e57]/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="email@company.ru"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-textSecondary mb-2">Сообщение</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-sm bg-[#f5f1ea] border border-[#e5ded6] text-text placeholder-[#6b5e57]/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-y transition-all"
                  placeholder="Ваш вопрос или предложение..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent text-white font-medium rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Отправить сообщение
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-10 lg:pl-10">
            <div>
              <h3 className="text-xl font-bold text-text mb-4">Центральный офис</h3>
              <p className="text-textSecondary leading-relaxed">
                г. Москва, ул. Инженерная, д. 1, стр. 1<br />
                Бизнес-центр "Технопарк", офис 505
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-4 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-textSecondary mb-1">Телефон</p>
                  <a href="tel:+70000000000" className="text-lg font-medium text-text hover:text-accent transition-colors">
                    +7 (XXX) XXX-XX-XX
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-4 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-textSecondary mb-1">Email</p>
                  <a href="mailto:info@crb-eng.ru" className="text-lg font-medium text-text hover:text-accent transition-colors">
                    info@crb-eng.ru
                  </a>
                </div>
              </div>
            </div>

            <div className="h-64 bg-gray-200 rounded-sm w-full flex items-center justify-center text-gray-400 font-medium border border-accentMuted">
              Map Placeholder
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
