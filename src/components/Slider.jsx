import { useEffect, useState } from 'react'
import MovieApi from '../services/MovieApi'

function Slider() {
	const [movies, setMovies] = useState([])

	useEffect(() => {
		MovieApi.fetchMovies().then((data) => setMovies(data))
	}, [])

	return (
		<div className='flex gap-4 pb-8 w-full overflow-x-auto no-scrollbar scroll-smooth carousel-padding'>
			{movies.map((movie) => (
				<img key={movie.id} src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} className='md:h-[440px] object-cover min-w-[90%] rounded-lg border border-gray-700 shadow-lg shadow-black/50' />
			))}
		</div>
	)
}

export default Slider