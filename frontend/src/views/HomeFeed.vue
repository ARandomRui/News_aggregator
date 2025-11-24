<template>
  <section class="feed">
    <header class="feed__header">
      <div>
        <p class="eyebrow">Today</p>
        <h1>Top Stories</h1>
        <p class="subhead">
          Stay current with curated headlines pulled from your connected API.
        </p>
      </div>
      <button class="refresh" @click="refresh">
        Refresh
      </button>
    </header>

    <CategoryFilter
      :categories="categories"
      :selected="store.selectedCategory"
      @update:selected="selectCategory"
    />

    <div class="feed__status" v-if="store.error">
      <p role="alert">
        {{ store.error }}
      </p>
    </div>

    <div class="feed__grid" v-if="store.isLoading">
      <div v-for="n in 6" :key="n" class="skeleton" />
    </div>

    <div class="feed__grid" v-else-if="store.filteredArticles.length">
      <ArticleCard
        v-for="article in store.filteredArticles"
        :key="article.id"
        :article="article"
      />
    </div>

    <div class="empty" v-else>
      <p>No stories for this category yet.</p>
      <button class="refresh" @click="refresh">
        Try again
      </button>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { useArticlesStore } from '../stores/articles'
import CategoryFilter from '../components/CategoryFilter.vue'
import ArticleCard from '../components/ArticleCard.vue'

const store = useArticlesStore()

const categories = [
  { label: 'All', value: 'all' },
  { label: 'General', value: 'general' },
  { label: 'Technology', value: 'technology' },
  { label: 'Business', value: 'business' },
  { label: 'Health', value: 'health' },
  { label: 'Sports', value: 'sports' },
  { label: 'Science', value: 'science' },
]

const selectCategory = (category) => {
  store.selectCategory(category)
  // Don't refresh from API when just changing category, use cached data
  const params =
    category === 'all'
      ? {}
      : { category }
  store.fetchArticles(params, false)
}

const refresh = () => {
  const params =
    store.selectedCategory === 'all'
      ? {}
      : { category: store.selectedCategory }
  store.fetchArticles(params, true) // Pass true to trigger API refresh
}

onMounted(() => {
  refresh()
})
</script>

<style scoped>
.feed {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 3rem;
}
.feed__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  color: var(--muted);
  margin: 0;
}
.feed__header h1 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin: 0.2rem 0;
}
.subhead {
  margin: 0;
  color: var(--text-secondary);
}
.refresh {
  border: none;
  background: var(--accent);
  color: #fff;
  padding: 0.65rem 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.feed__status {
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  background: #ffecec;
  color: #c03434;
}
.feed__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}
.skeleton {
  height: 320px;
  border-radius: 1.25rem;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0.3),
    rgba(255, 255, 255, 0)
  );
  background-color: #f2f2f2;
  animation: shimmer 1.4s infinite;
}
@keyframes shimmer {
  0% {
    background-position: -200px;
  }
  100% {
    background-position: 200px;
  }
}
.empty {
  text-align: center;
  color: var(--text-secondary);
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
}
</style>

