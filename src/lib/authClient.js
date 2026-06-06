import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export async function register(payload) {
  try {
    const response = await api.post('/api/auth/register', payload);
    return { status: response.status, ...response.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.code === 'ECONNABORTED') return { error: 'Request timed out' };
      if (err.response) return { status: err.response.status, ...err.response.data };
    }
    return { error: 'Network error' };
  }
}

export async function login(payload) {
  try {
    const response = await api.post('/api/auth/login', payload);
    return { status: response.status, ...response.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.code === 'ECONNABORTED') return { error: 'Login request timed out. Please try again.' };
      if (err.response) return { status: err.response.status, ...err.response.data };
    }
    return { error: 'Network error' };
  }
}

export function saveAuth({ token, user }, remember = true) {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem('auth_token', token);
  storage.setItem('auth_user', JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('auth_user');
  sessionStorage.removeItem('auth_token');
  sessionStorage.removeItem('auth_user');
}

export function getAuth() {
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
  const user = JSON.parse(localStorage.getItem('auth_user') || sessionStorage.getItem('auth_user') || 'null');
  return { token, user };
}

export async function fetchProfile(token) {
  const response = await api.get('/api/auth/profile', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
}
