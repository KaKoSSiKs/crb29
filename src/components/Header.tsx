import { useState, useEffect } from 'react'

const navItems = [
  { href: '#about', label: 'О нас' },
  { href: '#directions', label: 'Направления' },
  { href: '#projects', label: 'Проекты' },
  { href: '#capabilities', label: 'Возможности' },
  { href: '#news', label: 'Новости' },
  { href: '#partners', label: 'Партнёры' },
  { href: '#contacts', label: 'Контакты' },
]

export function Header() {
  const [menuOpen, setMenuOpenState] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-[#3b2a24] transition-all duration-300 border-b border-white/10 ${scrolled ? 'shadow-md' : ''}`}>
      {/* Top thin panel */}
      <div className={`bg-[#3b2a24] border-b border-white/10 transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-10'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-end gap-6 text-sm text-white/80">
          <a href="tel:+70000000000" className="hover:text-[#8b1a1a] transition-colors flex items-center gap-2">
            <span>+7 (XXX) XXX-XX-XX</span>
          </a>
          <a href="mailto:info@crb-eng.ru" className="hover:text-[#8b1a1a] transition-colors flex items-center gap-2">
            <span>info@crb-eng.ru</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className={`transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Logo Placeholder */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center text-xs text-white/50 font-bold group-hover:bg-white/20 transition-colors">
              LOGO
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white leading-tight group-hover:text-[#8b1a1a] transition-colors">ЦРБ</span>
              <span className="text-xs text-white/70 hidden sm:inline-block">Инжиниринговый центр</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-white font-medium hover:text-[#8b1a1a] transition-colors relative group py-2"
              >
                {label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8b1a1a] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Открыть меню"
            className="lg:hidden p-2 text-white hover:text-[#8b1a1a] transition-colors"
            onClick={() => setMenuOpenState(true)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-[#3b2a24] z-50 transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <span className="font-bold text-xl text-white">Меню</span>
            <button
              type="button"
              aria-label="Закрыть меню"
              className="p-2 text-white hover:text-[#8b1a1a] transition-colors"
              onClick={() => setMenuOpenState(false)}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <nav className="flex-1 flex flex-col items-center justify-center gap-8 p-8 overflow-y-auto">
            {navItems.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-2xl font-bold text-white hover:text-[#8b1a1a] transition-colors"
                onClick={() => setMenuOpenState(false)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="p-8 border-t border-white/10 bg-[#3b2a24]">
            <div className="flex flex-col items-center gap-4 text-white/80">
              <a href="tel:+70000000000" className="text-lg font-medium hover:text-[#8b1a1a] transition-colors">
                +7 (XXX) XXX-XX-XX
              </a>
              <a href="mailto:info@crb-eng.ru" className="text-lg font-medium hover:text-[#8b1a1a] transition-colors">
                info@crb-eng.ru
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
