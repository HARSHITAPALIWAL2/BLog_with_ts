import axios from 'axios'

// ek central axios instance banaya — 
// taaki har file mein alag alag URL na likhna pade
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api', // tumhara backend URL
  timeout: 10000, // 10 sec mein response nahi aaya toh error
  headers: {
    'Content-Type': 'application/json'
  }
})

// INTERCEPTOR — har request jaane se pehle yahan se guzarti hai
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
    // har request ke saath token automatically lag jaata hai
  }
  
  return config
})

// har response aane ke baad yahan se guzarta hai
axiosInstance.interceptors.response.use(
  (response) => response, // success — seedha return
  (error) => {
    if (error.response?.status === 401) {
      // token expire ho gaya — logout karo
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default axiosInstance