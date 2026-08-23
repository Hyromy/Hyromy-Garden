import { useEffect, useRef } from "react"
import { Background } from "../layouts/Backgrounds"

export default function NotFound() {
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (imgRef.current) {
        imgRef.current.style.transition = `${Math.random() * 2 + 3}s ease-in-out`
        imgRef.current.style.bottom = "0"
      }
    }, Math.random() * 5000 + 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <Background
      type="dotted"
      className="h-screen flex flex-col justify-center items-center text-center p-2"
    >
      <h2 className="text-accent-neon font-monocraft text-6xl">
        404
      </h2>
      <span className="font-monocraft">
        Lo que buscas existe en tu imaginación
      </span>
      <img
        ref={imgRef}
        src="/imgs/pop-cat.gif"
        className="absolute transition-transform"
        style={{ bottom: -107 }}
      />
    </Background>
  )
}
