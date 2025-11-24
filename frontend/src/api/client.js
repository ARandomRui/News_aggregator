import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000',
  timeout: 10000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Something went wrong while contacting the news service.'
    
    if (error.response) {
      // Handle backend error responses
      message = error.response.data?.detail || 
                error.response.data?.message || 
                error.response.data?.error ||
                `Server error: ${error.response.status} ${error.response.statusText}`
    } else if (error.request) {
      // Request was made but no response received
      message = 'Unable to reach the server. Make sure the backend is running on http://localhost:8000'
    } else {
      // Something else happened
      message = error.message || message
    }
    
    return Promise.reject(new Error(message))
  }
)

export default apiClient

