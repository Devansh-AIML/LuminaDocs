import api from './api';
export const login = (credentials) => api.post('/api/auth/login', credentials);
export const signup = (credentials) => api.post('/api/auth/signup', credentials);