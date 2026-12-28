import { API_BASE_URL } from './config.js';

export function handleExpiredSession(message = 'Sesi kamu telah berakhir, silakan login kembali.') {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  alert(message);
  window.location.replace('./login.html');
}

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    Accept: 'application/json',
    ...(options.headers || {}),
  };

  // Jangan set Content-Type manual saat pakai FormData agar boundary multipart tetap valid
  if (!(options.body instanceof FormData) && options.body) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    const errorBody = await response.json().catch(() => null);
    if (token) {
      handleExpiredSession();
    }
    const error = new Error(errorBody?.message || 'Sesi berakhir, silakan login ulang.');
    error.status = 401;
    error.body = errorBody;
    throw error;
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const error = new Error(errorBody?.message || 'Terjadi kesalahan pada server.');
    error.status = response.status;
    error.body = errorBody;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}