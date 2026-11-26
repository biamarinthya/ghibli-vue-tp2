<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  pelicula: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article
    class="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-emerald-500/60 transition-all duration-200 hover:-translate-y-1 shadow-lg"
  >
    <div class="relative aspect-[2/3] overflow-hidden bg-slate-800">
      <img
        :src="pelicula.image"
        :alt="pelicula.title"
        loading="lazy"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <span
        class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-emerald-400 text-xs font-semibold backdrop-blur"
      >
        ★ {{ pelicula.rt_score }}
      </span>
    </div>

    <div class="p-4 flex-1 flex flex-col justify-between gap-3">
      <div>
        <h3 class="font-semibold text-base text-white line-clamp-1">
          {{ pelicula.title }}
        </h3>
        <p class="text-xs text-slate-400 mt-1">
          {{ pelicula.director }} · {{ pelicula.release_date }}
        </p>
      </div>

      <RouterLink
        :to="`/detalle/${pelicula.id}`"
        class="w-full text-center py-2 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white text-sm font-medium transition-colors"
      >
        Ver detalle
      </RouterLink>
    </div>
  </article>
</template>