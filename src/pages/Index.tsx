import { useEffect, useRef } from "react"
import { MagneticCard } from "../components/Card"
import { InfiniteCarousel } from "../components/Carousel"
import { Background } from "../layouts/Backgrounds"
import CajonHerramientas from "../components/Bento"
import { TelescopeIcon } from "lucide-react"

export default function Index() {
  return (
    <Background
      type="dotted"
      className="min-h-screen flex flex-col"
    >
      <div className="max-w-6xl w-full mx-auto p-4">
        <MagneticCard
          action="attract"
          className="bg-bg border-2 border-border p-4 hover:border-accent group"
          placeholder="bg-accent"
          floatingFactor={1.01}
        >
          <Header />
          <div className="text-center">
            Desarrollador de software pragmático, apasionado por el detalle, la utilidad y la experimentación.
          </div>
        </MagneticCard>
      </div>
      <Software />
    </Background>
  )
}

function Header() {
  return (
    <header className="flex flex-col items-center mb-4">
      <h1 
        data-text="Hyromy"
        className="
          relative z-10 text-8xl font-extrabold transition-all duration-300 group-hover:text-(--bg)
          before:absolute before:left-0 before:top-0 before:-z-10 before:content-[attr(data-text)]
          before:text-transparent before:transition-all before:duration-300 group-hover:before:[-webkit-text-stroke:4px_var(--accent)]
          sm:text-9xl mb-3
        "
      >
        Hyromy
      </h1>
      <h2 className="text-3xl group-hover:text-accent transition-colors duration-300">
        Software Developer
      </h2>
    </header>
  )
}

function Software() {
  const counterRef = useRef<HTMLSpanElement>(null)

  // i dont care these names, i just want to optimase the calculations
  const a = 1000 * 60
  const b = a * 60
  const c = b * 24
  const d = c * 365
  const e = c * 30
  
  useEffect(() => {
    const startDate = new Date("2023-01-01T00:00:00Z")

    const updateCounter = () => {
      const now = new Date()
      const diff = now.getTime() - startDate.getTime()


      const years = Math.floor(diff / (d))
      const months = Math.floor((diff % (d)) / (e))
      const days = Math.floor((diff % (e)) / (c))
      
      const hours = String(Math.floor((diff % (c)) / (b))).padStart(2, '0')
      const minutes = String(Math.floor((diff % (b)) / (a))).padStart(2, '0')
      const seconds = String(Math.floor((diff % (a)) / 1000)).padStart(2, '0')

      if (counterRef.current) {
        counterRef.current.textContent = `${years}y ${months}m ${days}d - ${hours}:${minutes}:${seconds}`
      }
    }

    updateCounter()
    const intervalId = setInterval(updateCounter, 1000)

    return () => clearInterval(intervalId)
  })

  const name = "Trabajando en ello"
  const description = (
    <>
      Actualmente no hay proyectos para mostrar aquí, puedes ver mi perfil de <a href="https://github.com/Hyromy" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">GitHub</a> si te gana la curiosidad.
    </>
  )

  const projects = [
    { name, description, type: 1 },
    { name, description, type: 2 },
    { name, description, type: 3 },
  ]
  projects.push(...projects)
  projects.push(...projects)

  const ACCENT_CLASSES = {
    1: {
      border: "border-accent",
      hoverBorder: "hover:border-accent",
      bg: "bg-accent",
      hoverText: "group-hover:text-accent",
    },
    2: {
      border: "border-accent-alt",
      hoverBorder: "hover:border-accent-alt",
      bg: "bg-accent-alt",
      hoverText: "group-hover:text-accent-alt",
    },
    3: {
      border: "border-accent-neon",
      hoverBorder: "hover:border-accent-neon",
      bg: "bg-accent-neon",
      hoverText: "group-hover:text-accent-neon",
    },
  } as const

  const getAccentClasses = (type: number) => {
    return ACCENT_CLASSES[type as keyof typeof ACCENT_CLASSES] || ACCENT_CLASSES[1]
  }

  const counter = (
    <span
      ref={counterRef}
      className="text-accent font-mono bg-fg/25 px-1 py-0.5 rounded-sm"
    />
  )
  const projectBadge = (
    <span className="text-accent font-mono bg-fg/25 px-1 py-0.5 rounded-sm">
      ??
    </span>
  )

  return (
    <section className="mb-8">
      <h3 className="text-5xl font-bold max-w-7xl mx-auto px-4">
        Software section
      </h3>
      <article>
        <div className="flex flex-col gap-2 max-w-7xl w-full mx-auto px-4">
          <h4 className="text-2xl font-bold">
            Proyectos
          </h4>
          <p>
            Un vistazo rápido a los {projectBadge} proyectos que he creado o donde he colaborado.
            Ha pasado {counter} desde que empece a dedicarme al desarrollo de sistemas.
            Unos proyectos son más útiles que otros, pero sigue siendo divertido hacerlos.
          </p>
        </div>
        <InfiniteCarousel
          gap={6}
          items={projects.map((project, idx) => {
            const accent = getAccentClasses(project.type)

            return (
              <MagneticCard
                key={idx}
                action="attract"
                className={`border-2 border-border p-2 my-5 bg-bg w-64 flex flex-col ${accent.hoverBorder} group`}
                placeholder={accent.bg}
              >
                <span className={`${accent.hoverText} font-bold text-lg mb-2`}>
                  {project.name}
                </span>
                <span>
                  {project.description}
                </span>
              </MagneticCard>
            )
          })}
        />
      </article>
      <article className="flex flex-col gap-2 max-w-7xl w-full mx-auto px-4">
        <h4 className="text-2xl font-bold">
          Cajon de herramientas
        </h4>
        <CajonHerramientas
          tools={[
            {
              name: "test",
              description: "desc",
              color: "#ff0000",
              id: "1",
              icon: TelescopeIcon
            },
            {
              name: "test 2",
              description: "desc 2",
              color: "#ffff00",
              id: "2",
              icon: TelescopeIcon
            }
          ]}
        />
      </article>
    </section>
  )
}
