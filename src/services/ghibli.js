const BASE_URL = 'https://ghibliapi.vercel.app/films'

export async function obtenerPeliculas() {
  const response = await fetch(BASE_URL)
  if (!response.ok) {
    throw new Error('No se pudieron cargar las películas de Studio Ghibli.')
  }
  return await response.json()
}

export async function obtenerPeliculaPorId(id) {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) {
    throw new Error('No se pudo cargar el detalle de la película.')
  }
  return await response.json()
}