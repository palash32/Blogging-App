import { create } from 'zustand';
import { useAuthStore } from './authStore';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const useBlogStore = create((set, get) => ({

  blogs: [],
  loading: false,
  error: null,

  fetchBlogs: async () => {
    set({ loading: true, error: null });
    try {
      const url = API_URL.startsWith('http') ? `${API_URL}/blogs` : `/api/blogs`;
      const response = await fetch(url);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to fetch blogs' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to fetch blogs`);
      }
      
      const data = await response.json();
      set({ blogs: data, loading: false, error: null });
    } catch (error) {
      const errorMessage = error.message || 'Failed to fetch blogs. Make sure the backend server is running on port 3001.';
      set({ error: errorMessage, loading: false });
      console.error('Error fetching blogs:', error);
    }
  },

  createBlog: async (title, content) => {
    set({ loading: true, error: null });
    try {
      const { token } = useAuthStore.getState();
      if (!token) throw new Error('Not authenticated');

      const url = API_URL.startsWith('http') ? `${API_URL}/blogs` : `/api/blogs`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, content })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to create blog' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to create blog`);
      }
      
      const data = await response.json();
      const blogs = get().blogs;
      set({ blogs: [data, ...blogs], loading: false, error: null });
      return { success: true, blog: data };
    } catch (error) {
      const errorMessage = error.message || 'Failed to create blog. Make sure the backend server is running.';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  updateBlog: async (id, title, content) => {
    set({ loading: true, error: null });
    try {
      const { token } = useAuthStore.getState();
      if (!token) throw new Error('Not authenticated');

      const url = API_URL.startsWith('http') ? `${API_URL}/blogs/${id}` : `/api/blogs/${id}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, content })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to update blog' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to update blog`);
      }
      
      const data = await response.json();
      const blogs = get().blogs;
      const updatedBlogs = blogs.map(blog => blog.id === id ? data : blog);
      set({ blogs: updatedBlogs, loading: false, error: null });
      return { success: true, blog: data };
    } catch (error) {
      const errorMessage = error.message || 'Failed to update blog. Make sure the backend server is running.';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  deleteBlog: async (id) => {
    set({ loading: true, error: null });
    try {
      const { token } = useAuthStore.getState();
      if (!token) throw new Error('Not authenticated');

      const url = API_URL.startsWith('http') ? `${API_URL}/blogs/${id}` : `/api/blogs/${id}`;
      const response = await fetch(url, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to delete blog' }));
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to delete blog`);
      }
      const blogs = get().blogs;
      const updatedBlogs = blogs.filter(blog => blog.id !== id);
      set({ blogs: updatedBlogs, loading: false, error: null });
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to delete blog. Make sure the backend server is running.';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  clearError: () => set({ error: null })
}));
