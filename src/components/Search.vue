<script setup>
defineProps({
  busqueda: {
    type: String,
    default: '',
  },
  director: {
    type: String,
    default: '',
  },
  directores: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['update:busqueda', 'update:director'])
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-3 mb-6">
    <input
      type="search"
      aria-label="Buscar película por título"
      :value="busqueda"
      @input="$emit('update:busqueda', $event.target.value)"
      placeholder="Buscar película por título..."
      class="w-full sm:flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
    />

    <select
    aria-label="Filtrar por director"
      :value="director"
      @change="$emit('update:director', $event.target.value)"
      class="w-full sm:w-64 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
    >
      <option value="">Todos los directores</option>
      <option v-for="dir in directores" :key="dir" :value="dir">
        {{ dir }}
      </option>
    </select>
  </div>
</template>
