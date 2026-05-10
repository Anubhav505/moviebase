import { useEffect, useState } from "react"
import { getPopularMovies, searchMovies, getMovieDetails } from "./services/movieApi"
import Popular from "./pages/Popular"
import Search from "./components/Search"
import Details from "./components/Details"

function App() {
  const [popular, setPopular] = useState([])
  const [search, setSearch] = useState('')
  const [toggleDetails, setToggleDetails] = useState(false)
  const [id, setMovieId] = useState(null)
  const [details, setDetails] = useState(null)

  useEffect(() => {
    const fetchPopular = async () => {
      const result = await getPopularMovies()
      setPopular(result)
    }

    if (search.trim() === '') {
      fetchPopular()
    }
  }, [search])

  useEffect(() => {
    if (search.trim() === '') return

    const timer = setTimeout(async () => {
      const result = await searchMovies(search)
      setPopular(result)
    }, 400)

    return (() => clearTimeout(timer))
  }, [search])

  useEffect(() => {
    if (!id) return
    getMovieDetails(id).then(setDetails)
  }, [id])

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      <div>
        {toggleDetails && <Details
          details={details}
          setDetails={setDetails}
          setToggleDetails={setToggleDetails}
        />}
        <Popular popular={popular} setToggleDetails={setToggleDetails} setMovieId={setMovieId} />
      </div>
    </>
  )
}

export default App
