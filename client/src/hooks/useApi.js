import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const useApi = () => {
  const { token } = useAuthStore();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
  
  const get = async (endpoint) => {
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}${endpoint}` : `/api${endpoint}`;
      const response = await fetch(url, { headers });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Request failed`);
      }
      
      const data = await response.json();
      return { data, error: null };
    } catch (error) {
      const errorMessage = error.message || 'Request failed. Make sure the backend server is running on port 3001.';
      return { data: null, error: errorMessage };
    }
  };
  
  const post = async (endpoint, body) => {
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}${endpoint}` : `/api${endpoint}`;
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Request failed`);
      }
      
      const data = await response.json();
      return { data, error: null };
    } catch (error) {
      const errorMessage = error.message || 'Request failed. Make sure the backend server is running on port 3001.';
      return { data: null, error: errorMessage };
    }
  };
  
  const put = async (endpoint, body) => {
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}${endpoint}` : `/api${endpoint}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify(body)
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Request failed`);
      }
      
      const data = await response.json();
      return { data, error: null };
    } catch (error) {
      const errorMessage = error.message || 'Request failed. Make sure the backend server is running on port 3001.';
      return { data: null, error: errorMessage };
    }
  };
  
  const del = async (endpoint) => {
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}${endpoint}` : `/api${endpoint}`;
      const response = await fetch(url, {
        method: 'DELETE',
        headers
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Request failed`);
      }
      
      const data = await response.json();
      return { data, error: null };
    } catch (error) {
      const errorMessage = error.message || 'Request failed. Make sure the backend server is running on port 3001.';
      return { data: null, error: errorMessage };
    }
  };
  
  return { get, post, put, delete: del };
};
