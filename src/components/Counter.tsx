import { useEffect, useState, useRef } from 'react'

interface CounterProps {
  value: number
  suffix?: string
  label: string
}

export function Counter({ value, suffix = '', label }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let start = 0
          const end = value
          const duration = 2000
          const startTime = performance.now()

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            
            // Ease out quart
            const ease = 1 - Math.pow(1 - progress, 4)
            
            setCount(Math.floor(start + (end - start) * ease))

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(end)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-5xl lg:text-6xl font-bold text-accent mb-2 font-sans">
        {count}{suffix}
      </div>
      <div className="text-lg text-textSecondary font-medium uppercase tracking-wide">
        {label}
      </div>
    </div>
  )
}
