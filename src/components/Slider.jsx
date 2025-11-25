import { useEffect, useState } from 'react'
import MovieApi from '../services/MovieApi'

function Slider() {
	const [movies, setMovies] = useState([])

	useEffect(() => {
		MovieApi.fetchMovies().then((data) => setMovies(data))
	}, [])

	return (
		<div className='flex w-full overflow-x-auto py-8 no-scrollbar scroll-smooth'>
			{movies.map((movie) => (
				<img key={movie.id} src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} className='md:h-[290px] object-cover min-w-[90%] mr-8 rounded-lg border border-gray-700 shadow-xl' />
			))}
		</div>
	)
}

export default Slider