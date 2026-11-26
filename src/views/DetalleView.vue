<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { obtenerPeliculaPorId } from '../services/ghibli'
import { esFavorito, toggleFavorito } from '../services/favoritos'
import EstadoApi from '../components/EstadoApi.vue'

const route = useRoute()
const router = useRouter()

function volver() {
  if (window.history.state?.back) {
    router.back()
  } else {
    router.replace({ name: 'home' })
  }
}

const pelicula = ref(null)
const cargando = ref(false)
const error = ref('')
const guardado = ref(false)

async function cargarDetalle() {
  cargando.value = true
  error.value = ''
  try {
    pelicula.value = await obtenerPeliculaPorId(route.params.id)
    guardado.value = esFavorito(pelicula.value.id)
  } catch (err) {
    error.value = err.message || 'No se pudo cargar la película.'
  } finally {
    cargando.value = false
  }
}

function manejarFavorito() {
  if (!pelicula.value) return
  toggleFavorito(pelicula.value)
  guardado.value = esFavorito(pelicula.value.id)
}

watch(
  () => route.params.id,
  (id) => {
    if (id) {
      cargarDetalle()
    }
  },
  { immediate: true }
)
</script>

<template>
  <section>
    <button
      type="button"
      @click="volver"
      class="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
    >
      ← Volver
    </button>

    <EstadoApi :cargando="cargando" :error="error" @reintentar="cargarDetalle" />

    <article
      v-if="!cargando && !error && pelicula"
      class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl"
    >
      <div class="h-48 sm:h-64 w-full overflow-hidden bg-slate-800 relative">
        <img
          :src="pelicula.movie_banner || pelicula.image"
          :alt="pelicula.title"
          class="w-full h-full object-cover opacity-80"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
      </div>

      <div class="p-6 sm:p-8 -mt-16 relative flex flex-col md:flex-row gap-6">
        <img
          :src="pelicula.image"
          :alt="pelicula.title"
          class="w-40 sm:w-48 rounded-xl shadow-2xl border-2 border-slate-800 self-center md:self-start"
        />

        <div class="flex-1 space-y-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white">{{ pelicula.title }}</h1>
            <p class="text-sm text-emerald-400 mt-1">
              {{ pelicula.original_title }} ({{ pelicula.original_title_romanised }})
            </p>
          </div>

          <div class="flex flex-wrap gap-2 text-xs">
            <span class="px-3 py-1 rounded-full bg-slate-800 text-slate-200">
              Año: {{ pelicula.release_date }}
            </span>
            <span class="px-3 py-1 rounded-full bg-slate-800 text-slate-200">
              Duración: {{ pelicula.running_time }} min
            </span>
            <span class="px-3 py-1 rounded-full bg-slate-800 text-emerald-400 font-semibold">
              Puntaje: ★ {{ pelicula.rt_score }}/100
            </span>
          </div>

          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
            {{ pelicula.description }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-sm text-slate-400">
            <p><strong class="text-slate-200">Director:</strong> {{ pelicula.director }}</p>
            <p><strong class="text-slate-200">Productor:</strong> {{ pelicula.producer }}</p>
          </div>

          <div class="pt-4">
            <button
              type="button"
              @click="manejarFavorito"
              :class="
                guardado
                  ? 'bg-rose-600 hover:bg-rose-500 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              "
              class="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
            >
              {{ guardado ? '♥ Quitar de favoritos' : '♡ Agregar a favoritos' }}
            </button>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
