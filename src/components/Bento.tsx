/**
 * This component is a prototype
 * It has not been checked
 */

import {
  useState,
  useRef,
  useCallback,
  useLayoutEffect,
  type RefObject
} from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { X, type LucideIcon } from "lucide-react"

export interface Tool {
  id: string
  name: string
  icon: LucideIcon
  color: string
  description: string
}

// ---------------------------------------------------------------------------
// 1. Geometría del bento
// ---------------------------------------------------------------------------

function computeGridShape(count: number, targetRatio = 1.5) {
  if (count <= 0) return { columns: 1, rows: 1 }

  let best = { columns: count, rows: 1, waste: Infinity, ratioDiff: Infinity }
  let columns = 1

  while (columns <= count) {
    const rows = Math.ceil(count / columns)
    
    if (columns >= rows) {
      const waste = (columns * rows) - count
      const ratioDiff = Math.abs((columns / rows) - targetRatio)

      if (waste < best.waste || (waste === best.waste && ratioDiff < best.ratioDiff)) {
        best = { columns, rows, waste, ratioDiff }
      }
    }
    columns++
  }

  return { columns: best.columns, rows: best.rows }
}

const CELL_SIZE = 96
const GAP = 14

function useResponsiveColumns(idealColumns: number) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [columns, setColumns] = useState(idealColumns)

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const recalc = () => {
      const width = el.offsetWidth
      const maxFit = Math.max(1, Math.floor((width + GAP) / (CELL_SIZE + GAP)))
      setColumns(Math.min(idealColumns, maxFit))
    }

    recalc()
    const observer = new ResizeObserver(recalc)
    observer.observe(el)
    
    return () => observer.disconnect()
  }, [idealColumns])

  return { containerRef, columns }
}

// ---------------------------------------------------------------------------
// 2. Ícono arrastrable
// ---------------------------------------------------------------------------

function ToolIcon({
  tool,
  dropZoneRef,
  onDropSuccess,
  onDragStateChange,
}: {
  tool: Tool
  dropZoneRef: RefObject<HTMLDivElement | null>
  onDropSuccess: (tool: Tool) => void
  onDragStateChange: (dragging: boolean, overZone: boolean) => void
}) {
  const isOverZoneRef = useRef(false)
  const shouldReduceMotion = useReducedMotion()
  const Icon = tool.icon

  const checkOverZone = useCallback(
    (point: { x: number, y: number }) => {
      const zone = dropZoneRef.current
      if (!zone) return false
      const rect = zone.getBoundingClientRect()
      
      // Agregamos el scroll para evitar desajustes si el cajón está abajo en la página
      const scrollY = window.scrollY || 0
      const scrollX = window.scrollX || 0
      
      return (
        point.x >= rect.left + scrollX &&
        point.x <= rect.right + scrollX &&
        point.y >= rect.top + scrollY &&
        point.y <= rect.bottom + scrollY
      )
    },
    [dropZoneRef]
  )

  return (
    <motion.button
      type="button"
      drag
      dragSnapToOrigin
      dragElastic={0.1}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
      whileDrag={
        shouldReduceMotion
          ? { zIndex: 50 }
          : { scale: 1.12, zIndex: 50, boxShadow: "0 12px 24px rgba(0,0,0,0.18)" }
      }
      onDragStart={() => {
        isOverZoneRef.current = false
        onDragStateChange(true, false)
      }}
      onDrag={(_event, info) => {
        const over = checkOverZone(info.point)
        
        if (over !== isOverZoneRef.current) {
          isOverZoneRef.current = over
          onDragStateChange(true, over)
        }
      }}
      onDragEnd={() => {
        if (isOverZoneRef.current) onDropSuccess(tool)
        isOverZoneRef.current = false
        onDragStateChange(false, false)
      }}
      style={{ width: CELL_SIZE, height: CELL_SIZE, touchAction: "none" }}
      className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-black/5 bg-white shadow-sm cursor-grab select-none active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
    >
      <span
        className="flex items-center justify-center rounded-xl p-2.5"
        style={{ backgroundColor: `${tool.color}1a` }}
      >
        <Icon size={26} strokeWidth={1.8} style={{ color: tool.color }} />
      </span>
      <span className="w-full truncate px-1 text-center text-[11px] font-medium leading-none text-neutral-600">
        {tool.name}
      </span>
    </motion.button>
  )
}

// ---------------------------------------------------------------------------
// 3. Zona de info
// ---------------------------------------------------------------------------

function InfoZone({
  dropZoneRef,
  selectedTool,
  isOverZone,
  isDragging,
  onClear,
}: {
  dropZoneRef: RefObject<HTMLDivElement | null>
  selectedTool: Tool | null
  isOverZone: boolean
  isDragging: boolean
  onClear: () => void
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      ref={dropZoneRef}
      className={[
        "relative min-h-35 rounded-2xl border-2 border-dashed p-5 transition-colors duration-200",
        isOverZone
          ? "border-neutral-900 bg-neutral-50"
          : isDragging
          ? "border-neutral-400 bg-neutral-50/60"
          : "border-neutral-200",
      ].join(" ")}
    >
      <AnimatePresence mode="wait">
        {selectedTool ? (
          <motion.div
            key={selectedTool.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.18 }}
            className="flex items-start gap-4"
          >
            <span
              className="flex shrink-0 items-center justify-center rounded-xl p-3"
              style={{ backgroundColor: `${selectedTool.color}1a` }}
            >
              <selectedTool.icon size={28} strokeWidth={1.8} style={{ color: selectedTool.color }} />
            </span>
            <div className="flex-1">
              <h5 className="font-semibold text-neutral-900">{selectedTool.name}</h5>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                {selectedTool.description}
              </p>
            </div>
            <button
              type="button"
              onClick={onClear}
              aria-label="Quitar"
              className="rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-neutral-900"
            >
              <X size={16} />
            </button>
          </motion.div>
        ) : (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.15 }}
            className="text-sm text-neutral-400"
          >
            Arrastra un elemento hasta aquí para ver de qué se trata
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 4. Componente principal
// ---------------------------------------------------------------------------

export default function CajonHerramientas({ tools }: { tools: Tool[] }) {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [dragState, setDragState] = useState({ dragging: false, overZone: false })

  const dropZoneRef = useRef<HTMLDivElement | null>(null)

  const { columns: idealColumns } = computeGridShape(tools.length)
  const { containerRef, columns } = useResponsiveColumns(idealColumns)

  return (
    <div className="flex w-full flex-col">
      <div ref={containerRef} className="flex justify-center py-2">
        <div
          className="grid"
          style={{ gridTemplateColumns: `repeat(${columns}, ${CELL_SIZE}px)`, gap: GAP }}
        >
          {tools.map((tool) => (
            <ToolIcon
              key={tool.id}
              tool={tool}
              dropZoneRef={dropZoneRef}
              onDropSuccess={setSelectedTool}
              onDragStateChange={(dragging, overZone) => setDragState({ dragging, overZone })}
            />
          ))}
        </div>
      </div>

      <InfoZone
        dropZoneRef={dropZoneRef}
        selectedTool={selectedTool}
        isOverZone={dragState.overZone}
        isDragging={dragState.dragging}
        onClear={() => setSelectedTool(null)}
      />
    </div>
  )
}
