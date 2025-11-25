import Genres from "./components/Genres"
import Nav from "./components/Nav"
import Slider from "./components/Slider"

function App() {
  return (
    <div className="px-4 mx-auto max-w-6xl">
      <Nav />

      <Slider />

      <Genres />
    </div>
  )
}

export default App
