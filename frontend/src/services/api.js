
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Set the correct content type based on the request data
API.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    config.headers.delete('Content-Type');
  } else if (config.data && typeof config.data === 'object') {
    config.headers.set('Content-Type', 'application/json');
  }

  return config;
});

export default API;
