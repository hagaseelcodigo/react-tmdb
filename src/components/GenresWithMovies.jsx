import MovieList from "./MovieList"

function GenresWithMovies({ genres }) {
	return (
		<div>
			{genres.map((genre) => (
				<div key={genre.id} className="carousel-padding">
					<h2 className="font-semibold text-lg">{genre.name}</h2>

					<MovieList genreId={genre.id} />
				</div>
			))}
		</div>
	)
}

export default GenresWithMovies