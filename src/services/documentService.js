import api from './api';
export const getDocuments = () => api.get('/api/documents');
export const uploadDocument = (formData) => api.post('/api/documents', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const deleteDocument = (id) => api.delete(`/api/documents/${id}`);