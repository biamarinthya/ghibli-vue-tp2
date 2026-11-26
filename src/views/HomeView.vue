<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { obtenerPeliculas } from '../services/ghibli'
import Search from '../components/Search.vue'
import Item from '../components/Item.vue'
import Paginacion from '../components/Paginacion.vue'
import EstadoApi from '../components/EstadoApi.vue'

const route = useRoute()
const router = useRouter()

const peliculas = ref([])
const cargando = ref(false)
const error = ref('')

const busqueda = ref(route.query.q || '')
const busquedaDebounced = ref(route.query.q || '')
const directorSeleccionado = ref(route.query.director || '')

const paginaActual = ref(1)
const porPagina = 8

let timeoutId = null

async function cargarPeliculas() {
  cargando.value = true
  error.value = ''
  try {
    peliculas.value = await obtenerPeliculas()
  } catch (err) {
    error.value = err.message || 'Ocurrió un error al cargar el catálogo.'
  } finally {
    cargando.value = false
  }
}

onMounted(() => {
  cargarPeliculas()
})

onUnmounted(() => {
  clearTimeout(timeoutId)
})

watch(busqueda, (nuevoValor) => {
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    busquedaDebounced.value = nuevoValor
    paginaActual.value = 1
    actualizarUrl()
  }, 350)
})

watch(directorSeleccionado, () => {
  paginaActual.value = 1
  actualizarUrl()
})

function actualizarUrl() {
  const query = {}
  if (busquedaDebounced.value.trim()) query.q = busquedaDebounced.value.trim()
  if (directorSeleccionado.value) query.director = directorSeleccionado.value
  router.replace({ query })
}

const directores = computed(() => {
  const unicos = new Set(peliculas.value.map((p) => p.director))
  return [...unicos].sort()
})

const peliculasFiltradas = computed(() => {
  const texto = busquedaDebounced.value.toLowerCase().trim()
  return peliculas.value.filter((p) => {
    const coincideTitulo = p.title.toLowerCase().includes(texto)
    const coincideDirector =
      !directorSeleccionado.value || p.director === directorSeleccionado.value
    return coincideTitulo && coincideDirector
  })
})

const totalPaginas = computed(() =>
  Math.max(1, Math.ceil(peliculasFiltradas.value.length / porPagina))
)

const peliculasPaginadas = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina
  return peliculasFiltradas.value.slice(inicio, inicio + porPagina)
})

function cambiarPagina(nuevaPagina) {
  paginaActual.value = nuevaPagina
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <section>
    <div class="mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">Catálogo Studio Ghibli</h1>
      <p class="text-sm text-slate-400 mt-1">
        Explora las películas, filtra por director o guarda tus favoritas.
      </p>
    </div>

    <Search
      v-model:busqueda="busqueda"
      v-model:director="directorSeleccionado"
      :directores="directores"
    />

    <EstadoApi :cargando="cargando" :error="error" @reintentar="cargarPeliculas" />

    <template v-if="!cargando && !error">
      <div
        v-if="peliculasPaginadas.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
      >
        <Item v-for="peli in peliculasPaginadas" :key="peli.id" :pelicula="peli" />
      </div>

      <p v-else class="text-center text-slate-400 py-12">
        No se encontraron películas con esos criterios.
      </p>

      <Paginacion
        :pagina-actual="paginaActual"
        :total-paginas="totalPaginas"
        @cambiar-pagina="cambiarPagina"
      />
    </template>
  </section>
</template>