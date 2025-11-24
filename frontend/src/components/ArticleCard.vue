<template>
<article class="card">
    <figure class="thumb" v-if="article.image">
      <img :src="article.image" :alt="article.title" loading="lazy" />
    </figure>
    <div class="meta">
      <span class="source">{{ article.source }}</span>
      <span class="dot" />
      <span>{{ formattedDate }}</span>
    </div>
    <h2 class="title">
      <a :href="article.url" target="_blank" rel="noreferrer">
        {{ article.title }}
      </a>
    </h2>
    <p class="description">
      {{ article.description }}
    </p>
    <div class="footer">
      <span class="badge">{{ article.category ?? 'general' }}</span>
      <a class="cta" :href="article.url" target="_blank" rel="noreferrer">
        Read more →
      </a>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  article: {
    type: Object,
    required: true,
  },
})

const formattedDate = computed(() => {
  const date = props.article.publishedAt
  if (!date) return 'Unknown'
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date))
})
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border-radius: 1.25rem;
  padding: 1.25rem;
  gap: 0.75rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  min-height: 320px;
}
.thumb {
  width: 100%;
  height: 180px;
  border-radius: 1rem;
  overflow: hidden;
  margin: 0;
  background: #f5f5f5;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}
.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--muted);
}
.title {
  font-size: 1.15rem;
  margin: 0;
  line-height: 1.4;
}
.title a {
  color: inherit;
  text-decoration: none;
}
.title a:hover {
  color: var(--accent);
}
.description {
  flex: 1;
  color: var(--text-secondary);
  margin: 0;
}
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.badge {
  text-transform: capitalize;
  font-size: 0.75rem;
  padding: 0.2rem 0.8rem;
  border-radius: 999px;
  background: var(--badge-bg);
  color: var(--accent);
}
.cta {
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}
.cta:hover {
  text-decoration: underline;
}
@media (max-width: 600px) {
  .card {
    padding: 1rem;
  }
  .footer {
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
  }
}
</style>

