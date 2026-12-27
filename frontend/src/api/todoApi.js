import axios from 'axios';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Normalize backend / network errors into clean Error objects
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Check if the backend server is running.'
        : 'Unable to reach the server. Ensure Express and MongoDB are running.');
    const normalized = new Error(message);
    normalized.status = error.response?.status;
    normalized.details = error.response?.data?.details;
    return Promise.reject(normalized);
  }
);

export const checkHealth = async () => {
  const { data } = await api.get('/health');
  return data;
};

export const fetchTodos = async (params = {}) => {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')
  );
  const { data } = await api.get('/todos', { params: cleanParams });
  return data;
};

export const createTodo = async (payload) => {
  const { data } = await api.post('/todos', payload);
  return data;
};

export const updateTodo = async (id, payload) => {
  const { data } = await api.put(`/todos/${id}`, payload);
  return data;
};

export const toggleTodo = async (id) => {
  const { data } = await api.patch(`/todos/${id}/toggle`);
  return data;
};

export const deleteTodo = async (id) => {
  const { data } = await api.delete(`/todos/${id}`);
  return data;
};

export const clearCompletedTodos = async () => {
  const { data } = await api.delete('/todos/completed');
  return data;
};

export default api;
