import { geminiModel } from './firebase'

export async function pedirRecomendacion(pedidoUsuario, peliculas) {
  const catalogo = peliculas.map((peli) => ({
    titulo: peli.title,
    director: peli.director,
    anio: peli.release_date,
    duracionMinutos: Number(peli.running_time),
    puntaje: Number(peli.rt_score),
    sinopsis: peli.description,
  }))

  const prompt = `Sos un asistente que recomienda películas de Studio Ghibli.
Usá únicamente las películas del catálogo incluido abajo.
Respondé en español y en texto plano. Usá el título exacto de cada película.
Recomendá hasta tres películas y explicá brevemente por qué encajan.
Si el usuario pide una duración máxima, respetala.
Si ninguna película cumple el pedido, explicalo.

Pedido del usuario: ${pedidoUsuario}

Catálogo: ${JSON.stringify(catalogo)}`

  try {
    const resultado = await geminiModel.generateContent(prompt)
    const texto = resultado.response.text().trim()

    if (!texto) {
      throw new Error('Gemini devolvió una respuesta vacía. Volvé a intentar.')
    }

    return texto
  } catch (error) {
    const detalle = `${error?.code ?? ''} ${error?.message ?? ''}`

    if (/429|quota|resource[_ -]exhausted/i.test(detalle)) {
      throw new Error(
        'Se alcanzó el límite de uso de la IA. Volvé a intentar más tarde.'
      )
    }

    throw new Error(
      error?.message || 'No se pudo consultar a Gemini. Volvé a intentar.'
    )
  }
}