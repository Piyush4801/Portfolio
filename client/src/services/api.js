import axios from 'axios';

const DEFAULT_API_BASE_URL = import.meta.env.DEV
  ? '/api'
  : 'https://portfolio-gxzv.onrender.com/api';

const normalizeApiBaseUrl = (raw) => {
  const value = String(raw || '').trim().replace(/\/+$/, '');
  if (!value || /[<>]/.test(value)) return DEFAULT_API_BASE_URL;
  if (value.startsWith('/')) return value;

  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(withScheme);
    if (!parsed.pathname || parsed.pathname === '/') {
      parsed.pathname = '/api';
    }
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return DEFAULT_API_BASE_URL;
  }
};

const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 35000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let memoryToken = null;

export const setMemoryAuthToken = (token) => {
  memoryToken = token || null;
};

apiClient.interceptors.request.use((config) => {
  if (memoryToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${memoryToken}`;
  }
  return config;
});

export const publicApi = {
  getProfile: () => apiClient.get('/profile').then((r) => r.data.data),
  getSettings: () => apiClient.get('/settings').then((r) => r.data.data),
  getProjects: (params = {}) => apiClient.get('/projects', { params }).then((r) => r.data.data),
  getProjectBySlug: (slug) => apiClient.get(`/projects/${slug}`).then((r) => r.data.data),
  getSkills: (params = {}) => apiClient.get('/skills', { params }).then((r) => r.data.data),
  getExperience: () => apiClient.get('/experience').then((r) => r.data.data),
  getEducation: () => apiClient.get('/education').then((r) => r.data.data),
  getContributions: (params = {}) =>
    apiClient.get('/contributions', { params }).then((r) => r.data.data),
  getCertifications: () => apiClient.get('/certifications').then((r) => r.data.data),
  getHealth: () => apiClient.get('/health').then((r) => r.data),
  submitContact: (payload) => apiClient.post('/contact', payload).then((r) => r.data),
};

export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials).then((r) => r.data),
  logout: () => apiClient.post('/auth/logout').then((r) => r.data),
  me: () => apiClient.get('/auth/me').then((r) => r.data.data),
};

const makeAdminResource = (resource) => ({
  list: () => apiClient.get(`/admin/${resource}`).then((r) => r.data.data),
  create: (payload) => apiClient.post(`/admin/${resource}`, payload).then((r) => r.data.data),
  update: (id, payload) =>
    apiClient.put(`/admin/${resource}/${id}`, payload).then((r) => r.data.data),
  remove: (id) => apiClient.delete(`/admin/${resource}/${id}`).then((r) => r.data),
});

export const adminApi = {
  getOverview: () => apiClient.get('/admin/overview').then((r) => r.data.data),
  updateProfile: (payload) => apiClient.put('/admin/profile', payload).then((r) => r.data.data),
  updateSettings: (payload) => apiClient.put('/admin/settings', payload).then((r) => r.data.data),
  listMessages: (status = 'all') =>
    apiClient.get('/admin/messages', { params: { status } }).then((r) => r.data.data),
  updateMessageStatus: (id, status) =>
    apiClient.patch(`/admin/messages/${id}`, { status }).then((r) => r.data.data),
  deleteMessage: (id) => apiClient.delete(`/admin/messages/${id}`).then((r) => r.data),
  projects: makeAdminResource('projects'),
  skills: makeAdminResource('skills'),
  experience: makeAdminResource('experience'),
  education: makeAdminResource('education'),
  contributions: makeAdminResource('contributions'),
  certifications: makeAdminResource('certifications'),
};
