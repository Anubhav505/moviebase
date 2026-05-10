import StarRating from "../utils/StarRating"

const Popular = ({ popular, setToggleDetails, setMovieId }) => {
  return (
    <div className="w-full min-h-screen bg-zinc-950 p-4 sm:p-6 md:p-8">

      <h1 className="text-white text-sm sm:text-base font-bold tracking-tight mb-4">
        Popular Movies
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 sm:gap-6 items-start">

        {popular.map((movie) => (
          <div
            key={movie.id}
            onClick={() => {
              setToggleDetails(true)
              setMovieId(movie.id)
            }}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="aspect-[2/3] bg-black">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-3 flex flex-col gap-1">
              <h1 className="text-white font-semibold text-sm line-clamp-2">
                {movie.title}
              </h1>

              <StarRating vote={movie.vote_average} />
            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Popular