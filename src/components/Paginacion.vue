<script setup>
defineProps({
  paginaActual: {
    type: Number,
    required: true,
  },
  totalPaginas: {
    type: Number,
    required: true,
  },
})

defineEmits(['cambiar-pagina'])
</script>

<template>
  <div v-if="totalPaginas > 1" class="flex items-center justify-center gap-3 mt-8">
    <button
      type="button"
      :disabled="paginaActual === 1"
      @click="$emit('cambiar-pagina', paginaActual - 1)"
      class="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm font-medium text-slate-200 hover:border-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
    >
      Anterior
    </button>

    <span class="text-sm text-slate-400">
      Página <strong class="text-white">{{ paginaActual }}</strong> de {{ totalPaginas }}
    </span>

    <button
      type="button"
      :disabled="paginaActual === totalPaginas"
      @click="$emit('cambiar-pagina', paginaActual + 1)"
      class="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm font-medium text-slate-200 hover:border-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
    >
      Siguiente
    </button>
  </div>
</template>