import StarRating from "../utils/StarRating"

const Details = ({ details, setToggleDetails, setDetails }) => {
  if (!details) return null

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex justify-end">

      <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[50%] xl:w-[40%]h-screen bg-zinc-950 border-l border-zinc-800 overflow-y-auto p-4 sm:p-6 relative">

        <button
          onClick={() => {
            setToggleDetails(false)
            setDetails(null)
          }}
          className="absolute top-4 left-4 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white text-2xlflex items-center justify-center">
          ×
        </button>

        <div className="h-[300px] sm:h-[380px] md:h-[420px] bg-black rounded-2xl overflow-hidden flex items-center justify-center">
          <img
            src={`https://image.tmdb.org/t/p/w500${details.poster_path}`}
            alt={details.title}
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-white text-2xl sm:text-3xl font-bold mt-6">
          {details.title}
        </h1>

        <div className="text-white flex flex-wrap items-baseline gap-2 mt-2 text-sm sm:text-base">
          <StarRating vote={details.vote_average} /> • {details.release_date}
        </div>

        <p className="text-zinc-300 mt-6 leading-7 text-sm sm:text-base">
          {details.overview}
        </p>

      </div>

    </div>
  )
}

export default Details