import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const getTeam         = () => api.get('/team');
export const getServices     = () => api.get('/services');
export const getProjects     = (params) => api.get('/projects', { params });
export const getTestimonials = () => api.get('/testimonials');
export const submitContact   = (data) => api.post('/contact', data);

export default api;
