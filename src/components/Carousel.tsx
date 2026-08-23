import React, { useEffect, useRef, useState, type ReactNode } from "react"
import clsx from "clsx"

type InfiniteCarouselProps = {
  items: ReactNode[]
  speed?: number
  gap?: number
  maxBoost?: number
  noControls?: boolean
}

/**
 * A component that creates an infinite horizontal carousel.
 * 
 * @param items - An array of React nodes to be displayed in the carousel.
 * @param speed - The base speed of the carousel. Default is 0.25.
 * @param gap - The gap between items in the carousel. Default is undefined.
 * @param maxBoost - The maximum boost factor when dragging. Default is 16.
 * @param noControls - Whether to exclude the drag controls. Default is false.
 */
export function InfiniteCarousel({
  items,
  speed = 0.25,
  gap,
  maxBoost = 16,
  noControls = false,
}: InfiniteCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [notchOffsetPx, setNotchOffsetPx] = useState(0)

  const currentSpeed = useRef(speed)
  const position = useRef(0)
  const requestRef = useRef<number | null>(null)
  const isDraggingRef = useRef(false)
  const dragBoost = useRef(0)

  const gapStyle = gap ? `${gap * 0.25}rem` : "0px"

  useEffect(() => {
    const animate = () => {
      const boost = dragBoost.current * maxBoost
      const targetSpeed =
        isHovered && !isDraggingRef.current ? 0 : speed + boost

      currentSpeed.current += (targetSpeed - currentSpeed.current) * 0.05
      position.current -= currentSpeed.current

      if (containerRef.current) {
        const ul = containerRef.current.firstElementChild as HTMLElement
        if (ul) {
          const width = ul.offsetWidth
          const rawGap = getComputedStyle(containerRef.current).columnGap
          const parsedGap = parseFloat(rawGap)
          const gapPx = Number.isNaN(parsedGap) ? 0 : parsedGap
          const loopWidth = width + gapPx

          if (loopWidth > 0) {
            if (position.current <= -loopWidth) {
              position.current += loopWidth
            } else if (position.current > 0) {
              position.current -= loopWidth
            }
          }

          containerRef.current.style.transform = `translateX(${position.current}px)`
        }
      }

      requestRef.current = requestAnimationFrame(animate)
    }

    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [isHovered, speed, maxBoost])

  const notchTravel = 32
  const updateFromClientX = (clientX: number) => {
    if (!trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const delta = clientX - center
    const clamped = Math.max(-notchTravel, Math.min(notchTravel, delta))
    setNotchOffsetPx(clamped)
    dragBoost.current = clamped / notchTravel
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    isDraggingRef.current = true
    setDragging(true)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    updateFromClientX(e.clientX)
  }

  const endDrag = () => {
    isDraggingRef.current = false
    setDragging(false)
    dragBoost.current = 0
    setNotchOffsetPx(0)
  }

  const ul = (
    <ul
      className="flex items-center justify-center md:justify-start shrink-0"
      style={{ gap: gapStyle }}
    >
      {items.map((item, idx) => (
        <li key={idx} className="shrink-0">
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="relative w-full mb-2">
      <div
        className="w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={containerRef}
          className="flex w-max"
          style={{ gap: gapStyle }}
        >
          {ul}
          {React.cloneElement(ul, { key: "duplicate", "aria-hidden": true })}
        </div>
      </div>

      {!noControls && (
        <div
          ref={trackRef}
          className={clsx(
            "absolute border-2 rounded-full left-1/2 -bottom-2 -translate-x-1/2 h-4 w-27 flex items-center",
            "justify-center touch-none select-none cursor-grab active:cursor-grabbing bg-bg",
            dragging
              ? "border-accent"
              : "border-border hover:border-accent/75"
          )}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className={clsx(
              "h-1.5 w-8 rounded-full transition-all duration-300 ease-out",
              dragging
                ? "bg-accent"
                : "bg-border"
            )}
            style={{ transform: `translateX(${notchOffsetPx}px)` }}
          />
        </div>
      )}
    </div>  
  )
}
