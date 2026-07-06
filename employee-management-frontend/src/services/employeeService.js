import api from './api';

export const authService = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (data) => api.post('/api/auth/register', data),
  changePassword: (data) => api.post('/api/auth/change-password', data),
  logout: () => api.post('/api/auth/logout'),
};

export const employeeService = {
  getAll: () => api.get('/api/employees'),
  getById: (id) => api.get(`/api/employees/${id}`),
  getPaginated: (params) => api.get('/api/employees/pagination', { params }),
  search: (keyword, page = 0, size = 10) =>
    api.get('/api/employees/search', { params: { keyword, page, size } }),
  create: (formData) =>
    api.post('/api/employees', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    api.put(`/api/employees/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => api.delete(`/api/employees/${id}`),
  toggleStatus: (id) => api.patch(`/api/employees/${id}/toggle-status`),
  exportExcel: () =>
    api.get('/api/employees/export', { responseType: 'blob' }),
  getMyProfile: () => api.get('/api/employees/profile/me'),
  updateMyProfile: (formData) =>
    api.put('/api/employees/profile/me', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const departmentService = {
  getAll: () => api.get('/api/departments'),
  getById: (id) => api.get(`/api/departments/${id}`),
  search: (keyword) => api.get('/api/departments/search', { params: { keyword } }),
  create: (data) => api.post('/api/departments', data),
  update: (id, data) => api.put(`/api/departments/${id}`, data),
  delete: (id) => api.delete(`/api/departments/${id}`),
};

export const dashboardService = {
  getStats: () => api.get('/api/dashboard'),
};
