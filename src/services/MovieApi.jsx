const movieBase = import.meta.env.VITE_MOVIE_BASE
const apiKey = import.meta.env.VITE_API_KEY

const fetchMovies = async () => {
  const res = await fetch(`${movieBase}/discover/movie?api_key=${apiKey}`)
  const data = await res.json()
  
  return data.results
}

export default {
  fetchMovies,
}