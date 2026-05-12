'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { ChevronsLeftRight } from 'lucide-react'

interface BeforeAfterProps { beforeSrc: string; afterSrc: string; beforeAlt: string; afterAlt: string }

export default function BeforeAfter({ beforeSrc, afterSrc, beforeAlt, afterAlt }: BeforeAfterProps) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setSliderPos((Math.min(Math.max(clientX - rect.left, 0), rect.width) / rect.width) * 100)
  }, [])

  useEffect(() => {
    const slider = containerRef.current
    if (!slider) return
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX)
    const onTouchMove = (e: TouchEvent) => { e.preventDefault(); handleMove(e.touches[0].clientX) }
    const stopDrag = () => { document.removeEventListener('mousemove', onMouseMove); document.removeEventListener('touchmove', onTouchMove) }
    const onMouseDown = () => { document.addEventListener('mousemove', onMouseMove); document.addEventListener('mouseup', stopDrag, { once: true }) }
    const onTouchStart = () => { document.addEventListener('touchmove', onTouchMove, { passive: false }); document.addEventListener('touchend', stopDrag, { once: true }) }
    slider.addEventListener('mousedown', onMouseDown)
    slider.addEventListener('touchstart', onTouchStart, { passive: true })
    return () => { slider.removeEventListener('mousedown', onMouseDown); slider.removeEventListener('touchstart', onTouchStart); stopDrag() }
  }, [handleMove])

  return (
    <div ref={containerRef} role="img" aria-label={`Before and after: ${beforeAlt} and ${afterAlt}`}
      className="relative w-full aspect-[4/3] max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-elegant cursor-ew-resize select-none">
      <Image src={afterSrc} alt={afterAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute top-0 left-0 h-full overflow-hidden" style={{ width: `${sliderPos}%` }}>
        <Image src={beforeSrc} alt={beforeAlt} fill className="object-cover absolute top-0 left-0" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      <div className="absolute top-0 bottom-0 w-1 bg-white shadow-lg" style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white rounded-full w-8 h-8 shadow-md flex items-center justify-center">
          <ChevronsLeftRight className="w-4 h-4 text-brand-primary" />
        </div>
      </div>
      <span className="absolute bottom-3 left-3 bg-black/40 text-white text-xs px-2 py-1 rounded-full">Before</span>
      <span className="absolute bottom-3 right-3 bg-black/40 text-white text-xs px-2 py-1 rounded-full">After</span>
    </div>
  )
}
