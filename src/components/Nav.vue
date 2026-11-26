<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
    <nav class="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
      <RouterLink
        to="/"
        exact-active-class="text-emerald-400"
        class="text-xl font-bold tracking-tight text-white hover:text-emerald-400 transition-colors"
      >
        Ghibli<span class="text-emerald-400">Vue</span>
      </RouterLink>

      <ul class="flex items-center gap-2 text-sm font-medium">
        <li>
          <RouterLink
            to="/"
            exact-active-class="bg-emerald-600 text-white"
            active-class=""
            class="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Inicio
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/favoritos"
            class="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Favoritos
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/recomendador"
            class="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Recomendador IA
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>