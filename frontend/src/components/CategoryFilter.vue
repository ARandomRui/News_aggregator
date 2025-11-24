<template>
  <div class="filters">
    <button
      v-for="category in categories"
      :key="category.value"
      :class="['chip', { active: category.value === selected }]"
      @click="$emit('update:selected', category.value)"
    >
      {{ category.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  selected: {
    type: String,
    default: 'all',
  },
  categories: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['update:selected'])
</script>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.chip {
  border: 1px solid var(--border);
  padding: 0.45rem 1.25rem;
  border-radius: 999px;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}
.chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.chip.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  box-shadow: var(--shadow-sm);
}
</style>



