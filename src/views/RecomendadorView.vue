<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { obtenerPeliculas } from '../services/ghibli'
import { pedirRecomendacion } from '../services/recomendador'
import EstadoApi from '../components/EstadoApi.vue'

const peliculas = ref([])
const cargandoCatalogo = ref(false)
const errorCatalogo = ref('')

const pedido = ref('')
const respuestaIA = ref('')
const cargandoIA = ref(false)
const errorIA = ref('')

const sugerencias = [
  'Algo mágico y emotivo para ver en familia',
  'Una película corta con temática de naturaleza',
  'Un clásico de Hayao Miyazaki con puntaje alto',
]

async function cargarCatalogo() {
  cargandoCatalogo.value = true
  errorCatalogo.value = ''
  try {
    peliculas.value = await obtenerPeliculas()
  } catch (err) {
    errorCatalogo.value = err.message || 'Error al cargar el catálogo.'
  } finally {
    cargandoCatalogo.value = false
  }
}

async function consultarIA() {
  if (cargandoIA.value || !pedido.value.trim() || peliculas.value.length === 0) return
  cargandoIA.value = true
  errorIA.value = ''
  respuestaIA.value = ''

  try {
    respuestaIA.value = await pedirRecomendacion(pedido.value.trim(), peliculas.value)
  } catch (err) {
    errorIA.value = err.message
  } finally {
    cargandoIA.value = false
  }
}

function usarSugerencia(texto) {
  pedido.value = texto
  consultarIA()
}

const peliculasMencionadas = computed(() => {
  if (!respuestaIA.value) return []
  const texto = respuestaIA.value.toLowerCase()
  return peliculas.value.filter((p) => texto.includes(p.title.toLowerCase()))
})

onMounted(() => {
  cargarCatalogo()
})
</script>

<template>
  <section class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">Recomendador con IA</h1>
      <p class="text-sm text-slate-400 mt-1">
        Cuéntale a Gemini qué tienes ganas de ver y te recomendará películas del catálogo de Studio Ghibli.
      </p>
    </div>

    <EstadoApi
      :cargando="cargandoCatalogo"
      :error="errorCatalogo"
      @reintentar="cargarCatalogo"
    />

    <template v-if="!cargandoCatalogo && !errorCatalogo">
      <form
        @submit.prevent="consultarIA"
        class="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4"
      >
        <label for="pedido-ia" class="block text-sm font-medium text-slate-200">
          ¿Qué tipo de película buscas hoy?
        </label>

        <textarea
          id="pedido-ia"
          v-model="pedido"
          rows="3"
          placeholder="Ej: Quiero una historia relajante sobre la naturaleza y la amistad..."
          class="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
        ></textarea>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="sug in sugerencias"
            :key="sug"
            type="button"
            :disabled="cargandoIA"
            @click="usarSugerencia(sug)"
            class="text-xs px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            {{ sug }}
          </button>
        </div>

        <button
          type="submit"
          :disabled="cargandoIA || !pedido.trim()"
          class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          {{ cargandoIA ? 'Pensando recomendación...' : 'Pedir recomendación' }}
        </button>
      </form>

      <EstadoApi :cargando="cargandoIA" :error="errorIA" @reintentar="consultarIA" />

      <div
        v-if="respuestaIA && !cargandoIA"
        class="mt-6 bg-slate-900 border border-emerald-500/40 rounded-2xl p-5 sm:p-6 space-y-5"
      >
        <h2 class="text-lg font-semibold text-emerald-400">Recomendación de Gemini</h2>
        <p class="text-sm sm:text-base text-slate-200 whitespace-pre-line leading-relaxed">
          {{ respuestaIA }}
        </p>

        <div v-if="peliculasMencionadas.length > 0" class="pt-4 border-t border-slate-800">
          <p class="text-xs uppercase tracking-wider text-slate-400 mb-3">
            Ver en el catálogo
          </p>
          <div class="flex flex-wrap gap-2">
            <RouterLink
              v-for="peli in peliculasMencionadas"
              :key="peli.id"
              :to="`/detalle/${peli.id}`"
              class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-xs font-medium text-white transition-colors"
            >
              {{ peli.title }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </template>
  </section>
</template>