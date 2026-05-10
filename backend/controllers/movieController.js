const TMDB_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.TMDB_TOKEN}`
  }
}

const getPopular = async (req, res) => {
  try {
    const response = await fetch('https://api.themoviedb.org/3/movie/popular', TMDB_OPTIONS)
    const data = await response.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch popular movies' })
  }
}

const searchMovies = async (req, res) => {
  try {
    const { name } = req.query
    const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${name}`, TMDB_OPTIONS)
    const data = await response.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: 'Failed to search movies' })
  }
}

const getDetail = async (req, res) => {
  try {
    const { id } = req.query
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}`, TMDB_OPTIONS)
    const data = await response.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch movie details' })
  }
}

module.exports = { getPopular, searchMovies, getDetail }