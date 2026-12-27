import axios from 'axios';

const TOKEN_KEY = 'serviceflow_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 60000, // a sleeping free-tier server can take a while to wake
});

api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A rejected token ends the session everywhere in the app.
api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401 && error.config.headers.Authorization) {
    tokenStore.clear();
    window.dispatchEvent(new Event('session-expired'));
  }
  return Promise.reject(error);
});

export const errorMessage = (error) =>
  error.response?.data?.message || 'Cannot reach the server. Please try again.';
