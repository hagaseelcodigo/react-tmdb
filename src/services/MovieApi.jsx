const movieBase = import.meta.env.VITE_MOVIE_BASE
const apiKey = import.meta.env.VITE_API_KEY

const fetchGenres = async () => {
  const res = await fetch(`${movieBase}/genre/movie/list?api_key=${apiKey}`)
  const data = await res.json()
  
  return data.genres
}

const fetchMovies = async () => {
  const res = await fetch(`${movieBase}/discover/movie?api_key=${apiKey}`)
  const data = await res.json()
  
  return data.results
}

const fetchMoviesByGenre = async (genreId) => {
  const res = await fetch(`${movieBase}/discover/movie?api_key=${apiKey}&with_genres=${genreId}`)
  const data = await res.json()
  
  return data.results
}

export default {
  fetchGenres,  
  fetchMovies,
  fetchMoviesByGenre,  
}