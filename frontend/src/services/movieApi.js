const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const getPopularMovies = async () => {
  const response = await fetch(`${API_BASE_URL}/popular`)
  if (!response.ok) throw new Error('Failed to fetch popular movies')
  const data = await response.json()
  return data.results
}

export const searchMovies = async (query) => {
  const response = await fetch(`${API_BASE_URL}/search?name=${query}`)
  if (!response.ok) throw new Error('Failed to search movies')
  const data = await response.json()
  return data.results
}

export const getMovieDetails = async (id) => {
  const response = await fetch(`${API_BASE_URL}/detail?id=${id}`)
  if (!response.ok) throw new Error('Failed to fetch movie details')
  return await response.json()
}