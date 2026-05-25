import api from './client';

export const authApi = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  me: () => api.get('/api/auth/me'),
};

export const appsApi = {
  getAll: () => api.get('/api/applications'),
  getOne: (name) => api.get(`/api/applications/${name}`),
  create: (data) => api.post('/api/applications', data),
  remove: (name) => api.delete(`/api/applications/${name}`),
};

export const logsApi = {
  getLogs: (name, params) => api.get(`/api/applications/${name}/logs`, { params }),
};
