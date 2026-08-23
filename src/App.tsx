import { BrowserRouter, Routes } from "react-router-dom"
import { renderRoutes, availableRoutes } from "./routes/routes"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {renderRoutes(availableRoutes)}
      </Routes>
    </BrowserRouter>
  )
}
