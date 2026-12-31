import { useEffect, useRef, useState } from 'react'

export function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [nativeZone, setNativeZone] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reduced) return

    const root = document.documentElement

    const onMove = (e: MouseEvent) => {
      root.classList.add('custom-cursor-active')
      setVisible(true)

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }

      const target = e.target as HTMLElement | null
      const inNative = Boolean(target?.closest('input, textarea, select, iframe'))
      setNativeZone(inNative)

      const el = target?.closest('[data-cursor]') as HTMLElement | null
      setLabel(inNative ? '' : el?.dataset.cursor || '')
    }

    const onLeave = () => {
      setVisible(false)
      root.classList.remove('custom-cursor-active')
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      root.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  const hasLabel = label.length > 0

  return (
    <div
      className={`custom-cursor-layer pointer-events-none fixed inset-0 z-[130] transition-opacity duration-150 ${
        visible && !nativeZone ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div
        ref={cursorRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-[width,height,padding,transform,background-color] duration-150 ease-out ${
            hasLabel
              ? 'h-7 min-w-[78px] bg-[var(--accent)] px-3 text-[var(--accent-ink)] shadow-lg'
              : pressed
                ? 'h-3.5 w-3.5 scale-75 bg-[var(--accent)] ring-2 ring-[var(--bg)]'
                : 'h-3 w-3 bg-[var(--accent)] ring-2 ring-[var(--bg)]'
          }`}
        >
          {hasLabel && (
            <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
