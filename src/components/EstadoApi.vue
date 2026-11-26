<script setup>
defineProps({
  cargando: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
})

defineEmits(['reintentar'])
</script>

<template>
  <div v-if="cargando" class="flex flex-col items-center justify-center py-16 gap-3">
    <div class="w-10 h-10 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
    <p class="text-sm text-slate-400">Cargando datos...</p>
  </div>

  <div
    v-else-if="error"
    class="max-w-md mx-auto my-10 p-6 rounded-2xl bg-red-950/40 border border-red-800/60 text-center space-y-4"
  >
    <p class="text-red-300 text-sm font-medium">{{ error }}</p>
    <button
      type="button"
      @click="$emit('reintentar')"
      class="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors cursor-pointer"
    >
      Reintentar
    </button>
  </div>
</template>