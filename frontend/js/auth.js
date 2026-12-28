import { API_BASE_URL } from './config.js';
import { apiFetch } from './api.js';

export function getAuthState() {
  return {
    token: localStorage.getItem('token'),
    role: localStorage.getItem('userRole'),
  };
}

export function canAccessCreatorStudio() {
  const { token, role } = getAuthState();
  return Boolean(token) && (role === 'creator' || role === 'admin');
}

export function requireAuth(allowedRoles = null) {
  const { token, role } = getAuthState();

  if (!token) {
    window.location.replace('./login.html');
    return false;
  }

  if (Array.isArray(allowedRoles) && !allowedRoles.includes(role)) {
    alert('Akses ditolak: halaman Creator Studio hanya untuk role creator atau admin.');
    window.location.replace('./index.html');
    return false;
  }

  return true;
}

export function redirectIfAuthenticated() {
  if (localStorage.getItem('token')) {
    window.location.replace('./index.html');
  }
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(result?.message || 'Login gagal.');
    error.status = response.status;
    error.body = result;
    throw error;
  }

  localStorage.setItem('token', result.token);
  localStorage.setItem('userRole', result.user?.role ?? 'user');
  renderNavigation();
  return result;
}

export async function register(name, email, password, passwordConfirmation) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    }),
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(result?.message || 'Registrasi gagal.');
    error.status = response.status;
    error.body = result;
    throw error;
  }

  if (result.token) {
    localStorage.setItem('token', result.token);
  }
  if (result.user?.role) {
    localStorage.setItem('userRole', result.user.role);
  }
  renderNavigation();
  return result;
}

export async function getProfile() {
  const result = await apiFetch('/auth/me');
  return result.user;
}

export async function logout() {
  try {
    await apiFetch('/auth/logout', { method: 'POST' });
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    window.location.replace('./login.html');
  }
}

export function renderNavigation() {
  const { token, role } = getAuthState();

  const creatorMenuEl = document.querySelector('#creator-studio-menu');
  const loginLinkEl = document.querySelector('#login-link');
  const logoutBtnEl = document.querySelector('#logout-btn');
  const roleBadgeEl = document.querySelector('#role-badge');

  if (creatorMenuEl) {
    creatorMenuEl.classList.toggle('hidden', !canAccessCreatorStudio());
  }

  if (loginLinkEl) {
    loginLinkEl.classList.toggle('hidden', Boolean(token));
  }

  if (logoutBtnEl) {
    logoutBtnEl.classList.toggle('hidden', !token);
  }

  if (roleBadgeEl) {
    roleBadgeEl.textContent = token ? `Role: ${role || 'user'}` : 'Guest';
  }
}