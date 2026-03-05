import { useEffect } from 'react'
import type { Direction } from '../data/directions'
import { projects } from '../data/projects'

interface DirectionModalProps {
  direction: Direction | null
  onClose: () => void
}

export function DirectionModal({ direction, onClose }: DirectionModalProps) {
  const isOpen = direction !== null

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const related = direction
    ? projects.filter((p) => p.directionId === direction.id)
    : []

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden
      />

      {/* Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-2xl bg-white z-50 overflow-y-auto transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Image Placeholder */}
        <div className="relative h-64 bg-gray-200 flex items-center justify-center flex-shrink-0">
          <div className="text-center text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium">Фото направления</span>
          </div>

          {/* Close button */}
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white rounded-full text-[#3b2a24] hover:bg-[#f5f1ea] transition-colors shadow-md"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 lg:p-10">
          {/* Heading */}
          <div className="border-l-4 border-[#8b1a1a] pl-5 mb-8">
            <p className="text-sm font-semibold text-[#8b1a1a] uppercase tracking-wider mb-1">
              Направление деятельности
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#3b2a24] leading-tight">
              {direction?.title}
            </h2>
          </div>

          {/* Full Description */}
          <div className="space-y-4 text-[#6b5e57] leading-relaxed mb-10">
            {direction?.fullDescription.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Competencies */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-[#3b2a24] mb-4">Компетенции</h3>
            <ul className="space-y-3">
              {direction?.competencies.map((comp, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#8b1a1a] mt-2 flex-shrink-0" />
                  <span className="text-[#6b5e57]">{comp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="mb-10">
              <h3 className="text-lg font-bold text-[#3b2a24] mb-6">Проекты в этой сфере</h3>
              <div className="space-y-4">
                {related.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex gap-4 p-4 rounded-sm border border-[#e5ded6] bg-[#f5f1ea] hover:border-[#8b1a1a]/40 transition-colors"
                  >
                    <div className="w-16 h-16 bg-gray-300 rounded-sm flex-shrink-0 flex items-center justify-center text-gray-400 text-xs">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-[#8b1a1a] uppercase tracking-wide">{proj.year}</span>
                      </div>
                      <p className="font-semibold text-[#3b2a24] text-sm mb-1">{proj.title}</p>
                      <p className="text-xs text-[#6b5e57] leading-relaxed line-clamp-2">{proj.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Close button bottom */}
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 border border-[#e5ded6] text-[#6b5e57] font-medium rounded-sm hover:bg-[#f5f1ea] transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </>
  )
}
