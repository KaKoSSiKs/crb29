export function Footer() {
  return (
    <footer className="bg-[#3b2a24] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Desc */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center text-xs text-white/50 font-bold">
                LOGO
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">ЦРБ</span>
                <span className="text-xs text-white/60">Инжиниринговый центр</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Комплексные инженерные решения для промышленности. Разработка, производство и внедрение инновационных технологий.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Навигация</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#about" className="hover:text-white transition-colors">О компании</a></li>
              <li><a href="#directions" className="hover:text-white transition-colors">Направления</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Проекты</a></li>
              <li><a href="#capabilities" className="hover:text-white transition-colors">Возможности</a></li>
              <li><a href="#news" className="hover:text-white transition-colors">Новости</a></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Контакты</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 flex-shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>г. Москва, ул. Инженерная, д. 1</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+70000000000" className="hover:text-white transition-colors">+7 (XXX) XXX-XX-XX</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@crb-eng.ru" className="hover:text-white transition-colors">info@crb-eng.ru</a>
              </li>
            </ul>
          </div>

          {/* Socials / Action */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Сотрудничество</h3>
            <p className="text-sm text-white/70 mb-6">
              Готовы обсудить ваш проект? Оставьте заявку, и мы свяжемся с вами.
            </p>
            <a
              href="#contacts"
              className="inline-block px-6 py-3 border border-white/30 text-white text-sm font-medium rounded-sm hover:bg-white hover:text-[#3b2a24] transition-all duration-300"
            >
              Оставить заявку
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Инжиниринговый центр ЦРБ. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
