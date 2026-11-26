<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { obtenerFavoritos, quitarFavorito } from '../services/favoritos'

const favoritos = ref([])

onMounted(() => {
  favoritos.value = obtenerFavoritos()
})

function eliminar(id) {
  favoritos.value = quitarFavorito(id)
}
</script>

<template>
  <section>
    <div class="mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">Mis Favoritos</h1>
      <p class="text-sm text-slate-400 mt-1">
        Películas guardadas en tu navegador ({{ favoritos.length }}).
      </p>
    </div>

    <TransitionGroup
      appear
      name="lista"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
    >
      <article
        v-for="peli in favoritos"
        :key="peli.id"
        class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-lg"
      >
        <img
          :src="peli.image"
          :alt="peli.title"
          class="w-full aspect-[2/3] object-cover bg-slate-800"
        />

        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <h3 class="font-semibold text-white line-clamp-1">{{ peli.title }}</h3>
            <p class="text-xs text-slate-400 mt-1">
              {{ peli.director }} · {{ peli.release_date }}
            </p>
          </div>

          <div class="flex gap-2">
            <RouterLink
              :to="`/detalle/${peli.id}`"
              class="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-emerald-600 text-xs font-medium text-white transition-colors"
            >
              Ver detalle
            </RouterLink>
            <button
              type="button"
              @click="eliminar(peli.id)"
              class="px-3 py-2 rounded-lg bg-rose-950/60 hover:bg-rose-600 border border-rose-800/60 text-rose-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Quitar
            </button>
          </div>
        </div>
      </article>
    </TransitionGroup>

    <div
      v-if="favoritos.length === 0"
      class="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-4"
    >
      <p class="text-slate-400">Todavía no agregaste ninguna película a favoritos.</p>
      <RouterLink
        to="/"
        class="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
      >
        Explorar catálogo
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.lista-enter-active,
.lista-leave-active {
  transition: all 0.3s ease;
}

.lista-enter-from,
.lista-leave-to {
  opacity: 0;
  transform: scale(0.92);
}
</style>