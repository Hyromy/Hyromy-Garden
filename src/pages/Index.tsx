import { MagneticCard } from "../components/Card"
import { Background } from "../layouts/Backgrounds"

export default function Index() {
  return (
    <Background
      type="dotted"
      className="min-h-screen flex flex-col"
    >
      <div className="flex justify-center p-4">
        <MagneticCard
          action="attract"
          className="bg-bg border-2 border-border p-4 hover:border-accent group"
          placeholder="bg-accent w-full max-w-7xl"
          floatingFactor={1.01}
        >
          <Header />
          <div className="text-center">
            Desarrollador de software pragmático, apasionado por el detalle, la utilidad y la experimentación.
          </div>
        </MagneticCard>
      </div>
      <Software />
      <Workshop />
      <Gaming />
      <Me />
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
  return (
    <section>
      software section
    </section>
  )
}

function Workshop() {
  return (
    <section>
      workshop section
    </section>
  )
}

function Gaming() {
  return (
    <section>
      gaming section
    </section>
  )
}

function Me() {
  return (
    <section>
      me section
    </section>
  )
}
