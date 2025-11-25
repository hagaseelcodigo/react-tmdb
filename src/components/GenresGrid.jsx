function GenresGrid({ genres }) {
	return (
		<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 my-8">
			{genres.slice(0, 8).map((genre) => (
				<div key={genre.id} className="bg-gray-800 py-8 rounded-lg shadow-xl hover:scale-105 transition-all duration-150 ease-in cursor-pointer">
					<h2 className="font-semibold text-lg text-center">{genre.name}</h2>
				</div>
			))}
		</div>
	)
}

export default GenresGrid