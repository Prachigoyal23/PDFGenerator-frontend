import axios from 'axios';

// Reads from .env: VITE_API_BASE_URL (defaults to empty string for relative proxy, or explicit backend URL)
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';

const API_TIMEOUT = import.meta.env.VITE_REQUEST_TIMEOUT_MS
  ? parseInt(import.meta.env.VITE_REQUEST_TIMEOUT_MS, 10)
  : 120000;

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
});

// ---- Auth ----------------------------------------------------------------
const TOKEN_KEY = 'pdfgen_token';
export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY); } catch (_) { return null; }
};
export const setToken = (t) => {
  try { localStorage.setItem(TOKEN_KEY, t); } catch (_) { /* ignore */ }
};
export const clearToken = () => {
  try { localStorage.removeItem(TOKEN_KEY); } catch (_) { /* ignore */ }
};

API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Expired / invalid session -> send the user back to the login page
API.interceptors.response.use(
  (res) => res,
  (err) => {
    const isLogin = String(err.config?.url || '').includes('/api/auth/login');
    if (err.response?.status === 401 && !isLogin) {
      clearToken();
      window.dispatchEvent(new Event('auth:logout'));
    }
    return Promise.reject(err);
  }
);

export const login = async (username, password) => {
  const response = await API.post('/api/auth/login', { username, password });
  return response.data;
};

export const fetchMe = async () => {
  const response = await API.get('/api/auth/me');
  return response.data;
};

export const fetchHistory = async (limit = 100) => {
  const response = await API.get('/api/history', { params: { limit } });
  return response.data;
};

export const checkHealth = async () => {
  const response = await API.get('/api/health');
  return response.data;
};

export const fetchTemplates = async () => {
  const response = await API.get('/api/templates');
  return response.data;
};

export const saveTemplate = async (templateData) => {
  const response = await API.post('/api/templates', templateData);
  return response.data;
};

export const deleteTemplate = async (id) => {
  const response = await API.delete(`/api/templates/${id}`);
  return response.data;
};

export const parseExcelFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await API.post('/api/pdf/parse-excel', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// Dynamically prefixes baseURL from .env so sample download works regardless of deployment host
export const downloadSampleExcelBlob = (templateId) =>
  API.get('/api/pdf/sample-excel', { params: { templateId }, responseType: 'blob' });

export const previewTemplateHtml = async (templateId, customTemplate, record, showHighlights = true) => {
  const response = await API.post('/api/pdf/preview-html', {
    templateId,
    customTemplate,
    record,
    showHighlights,
  });
  return response.data;
};

export const generateSinglePdfBlob = async (templateId, customTemplate, record) => {
  const response = await API.post(
    '/api/pdf/generate-single',
    { templateId, customTemplate, record },
    { responseType: 'blob' }
  );
  return response;
};

export const generateSingleDocxBlob = async (templateId, customTemplate, record) => {
  const response = await API.post(
    '/api/pdf/generate-single-docx',
    { templateId, customTemplate, record },
    { responseType: 'blob' }
  );
  return response;
};

export const generateBatchZipBlob = async (templateId, customTemplate, records, mapping) => {
  const response = await API.post(
    '/api/pdf/generate-batch-zip',
    { templateId, customTemplate, records, mapping },
    { responseType: 'blob' }
  );
  return response;
};

export const generateBatchDocxZipBlob = async (templateId, customTemplate, records, mapping) => {
  const response = await API.post(
    '/api/pdf/generate-batch-docx-zip',
    { templateId, customTemplate, records, mapping },
    { responseType: 'blob' }
  );
  return response;
};

export default API
