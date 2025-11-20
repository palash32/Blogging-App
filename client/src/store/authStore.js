import { create } from 'zustand';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  init: () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ token, user, isAuthenticated: true });
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  },

  signup: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}/auth/signup` : `/api/auth/signup`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Signup failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Signup failed`);
      }
      
      const data = await response.json();
      const { token, user } = data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      set({ token, user, isAuthenticated: true, loading: false, error: null });
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Signup failed. Make sure the backend server is running on port 3001.';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}/auth/login` : `/api/auth/login`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Login failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Login failed`);
      }
      
      const data = await response.json();
      const { token, user } = data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      set({ token, user, isAuthenticated: true, loading: false, error: null });
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Login failed. Make sure the backend server is running on port 3001.';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ token: null, user: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null })
}));
