import { useEffect, useState } from "react"
import MovieApi from "../services/MovieApi"
import GenresGrid from "./GenresGrid"
import GenresWithMovies from "./GenresWithMovies"

function Genres() {
	const [genres, setGenres] = useState([])

	useEffect(() => {
		MovieApi.fetchGenres().then((data) => setGenres(data))
	}, [])

	return (
		<div>
			<GenresGrid genres={genres} />			

			<GenresWithMovies genres={genres} />
		</div>
	)
}

export default Genres