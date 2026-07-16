import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
})

// Attach the JWT to every outgoing request, if we have one
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('wh_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Normalize error messages so components can just read err.message
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      Object.values(error.response?.data || {})[0] ||
      'Something went wrong. Please try again.'
    return Promise.reject(new Error(message))
  }
)

export default client
