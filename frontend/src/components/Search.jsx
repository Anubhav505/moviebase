const Search = ({ search, setSearch }) => {
  return (
    <div className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide text-yellow-400">
        MOVIEBASE
      </h1>

      <div className="w-full sm:w-72">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movies..."
          className="w-full bg-zinc-900 text-white px-4 py-2 rounded-lg outline-none border border-zinc-700 focus:border-yellow-400"
        />
      </div>

    </div>
  )
}

export default Search