import { useEffect, useState } from "react"
import Movie from "./Movie"
import MovieApi from "../services/MovieApi"

function MovieList({ genreId }) {
  const [movies, setMovies] = useState([])
  
  useEffect(() => {
    MovieApi.fetchMoviesByGenre(genreId).then((data) => setMovies(data))
  }, [genreId])

  return (
    <div className="flex overflow-x-auto gap-4 no-scrollbar scroll-smooth px-2 py-4 -mx-2">
      {movies.map((movie) => (
        <Movie key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieList