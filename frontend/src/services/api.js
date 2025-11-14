import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  logout: (refreshToken) => api.post('/auth/logout/', { refresh: refreshToken }),
};

// Projects APIs
export const projectsAPI = {
  getAll: () => api.get('/projects/'),
  getById: (id) => api.get(`/projects/${id}/`),
  create: (data) => api.post('/projects/', data),
};

// Blog APIs
export const blogAPI = {
  getAll: () => api.get('/blog/'),
  getById: (id) => api.get(`/blog/${id}/`),
};

// Donations APIs
export const donationsAPI = {
  create: (data) => api.post('/donations/', data),
  getAll: () => api.get('/donations/'),
};

// Volunteers APIs
export const volunteersAPI = {
  register: (data) => api.post('/volunteers/', data),
};

// Media APIs
export const mediaAPI = {
  getAll: () => api.get('/media/'),
  getByType: (type) => api.get(`/media/?media_type=${type}`),
};

// Contact APIs
export const contactAPI = {
  sendMessage: (data) => api.post('/contact/', data),
};

// Statistics APIs
export const statsAPI = {
  get: () => api.get('/statistics/'),
};

export default api;
