function Movie({ movie }) {
  return (
		<>
			<img src={`https://image.tmdb.org/t/p/original${movie.poster_path}`} alt={movie.title} className="w-[170px] md:w-[280px] rounded-lg border border-gray-700 hover:scale-105 transition-all duration-150 ease-in cursor-pointer shadow-md shadow-black/50" />
		</>
	)
}

export default Movie