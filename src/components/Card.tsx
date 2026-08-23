import { useRef, type ReactNode, type MouseEvent } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"

type MagneticCardProps = {
  children: ReactNode
  action: "attract" | "repel"
  className?: string
  placeholder?: string
  floatingFactor?: number
}

/**
 * A magnetic card component that responds to mouse movement.
 * 
 * @param children - The content to be displayed inside the card.
 * @param action - The action of the card. Can be "attract" or "repel".
 * @param className - Additional CSS classes to apply to the card container.
 * @param placeholder - Additional CSS classes to apply to the placeholder container.
 * @param floatingFactor - A multiplier for the floating effect. Default is 1.
 */
export function MagneticCard({
  children,
  action,
  className,
  placeholder,
  floatingFactor = 1,
}: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const mouseX = useSpring(x, springConfig)
  const mouseY = useSpring(y, springConfig)

  const actionMultiplier = action == "repel" ? -1 : 1
  const translateX = useTransform(mouseX, (latest) => latest * 32 * actionMultiplier)
  const translateY = useTransform(mouseY, (latest) => latest * 32 * actionMultiplier)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()

    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = (e.clientX - centerX) / rect.width
    const distanceY = (e.clientY - centerY) / rect.height

    const deadZoneFactorX = Math.abs(distanceX) < 0.15 ? distanceX * 0.3 : distanceX
    const deadZoneFactorY = Math.abs(distanceY) < 0.15 ? distanceY * 0.3 : distanceY

    x.set(deadZoneFactorX)
    y.set(deadZoneFactorY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="relative">
      <div
        aria-hidden
        className={`absolute inset-px rounded-[inherit] transition-colors duration-300 ${placeholder}`}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          x: translateX,
          y: translateY,
        }}
        whileHover={{
          scale: floatingFactor,
          zIndex: 50,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className={`relative will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}
