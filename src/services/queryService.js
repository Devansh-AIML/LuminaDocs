import api from './api';
export const askQuestion = (payload) => api.post('/api/query/ask', payload);