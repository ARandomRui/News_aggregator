import { defineStore } from 'pinia'
import apiClient from '../api/client'

const fallbackArticles = [
  {
    id: 'demo-1',
    title: 'Breaking: Demo Headline to verify layout',
    source: 'Sample Newswire',
    published_at: new Date().toISOString(),
    description:
      'Replace this placeholder by connecting your real API endpoint via VITE_API_BASE_URL.',
    url: '#',
    image_url:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
    category: 'general',
    author: 'Orbit Bot',
  },
  {
    id: 'demo-2',
    title: 'Second article to showcase the multi-column grid',
    source: 'Mock Journal',
    published_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    description:
      'Your feed will immediately refresh once the fetchArticles action hits your live API.',
    url: '#',
    image_url:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    category: 'technology',
    author: 'Orbit Bot',
  },
]

export const useArticlesStore = defineStore('articles', {
  state: () => ({
    articles: mapArticles(fallbackArticles),
    isLoading: false,
    error: '',
    selectedCategory: 'all',
  }),

  getters: {
    filteredArticles(state) {
      if (state.selectedCategory === 'all') return state.articles
      return state.articles.filter(
        (article) => article.category === state.selectedCategory
      )
    },
  },

  actions: {
    async fetchArticles(params = {}, refresh = false) {
      this.isLoading = true
      this.error = ''

      try {
        const requestParams = { ...params }
        if (refresh) {
          requestParams.refresh = 'true'
        }
        const { data } = await apiClient.get('/news', { params: requestParams })
        const items = Array.isArray(data?.articles ?? data) ? data.articles ?? data : []
        this.articles = mapArticles(items)
      } catch (err) {
        this.error = err.message
      } finally {
        this.isLoading = false
      }
    },

    selectCategory(category) {
      this.selectedCategory = category
    },
  },
})

function mapArticles(list) {
  return list.map((article) => ({
    id: article.id,
    title: article.title ?? 'Untitled article',
    source: article.source ?? 'Unknown source',
    publishedAt: article.published_at ?? article.created_at ?? '',
    description: article.description ?? '',
    url: article.url ?? '#',
    image: article.image ?? article.image_url ?? '',
    category: article.category ?? 'general',
    author: article.author ?? '',
  }))
}

