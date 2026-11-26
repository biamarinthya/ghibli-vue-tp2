const STORAGE_KEY = 'ghibli_favoritos'

export function obtenerFavoritos() {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function esFavorito(id) {
  const favoritos = obtenerFavoritos()
  return favoritos.some((peli) => peli.id === id)
}

export function toggleFavorito(pelicula) {
  const favoritos = obtenerFavoritos()
  const existe = favoritos.some((peli) => peli.id === pelicula.id)

  let nuevaLista
  if (existe) {
    nuevaLista = favoritos.filter((peli) => peli.id !== pelicula.id)
  } else {
    nuevaLista = [...favoritos, pelicula]
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevaLista))
  return nuevaLista
}

export function quitarFavorito(id) {
  const favoritos = obtenerFavoritos().filter((peli) => peli.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos))
  return favoritos
}