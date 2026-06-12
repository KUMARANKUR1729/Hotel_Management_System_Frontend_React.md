import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = sessionStorage.getItem('accessToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; field?: string }>) => {
    const status = error.response?.status;
    const data = error.response?.data;

    switch (status) {
      case 401: {
        // Token expired — attempt silent refresh
        const refreshToken = sessionStorage.getItem('refreshToken');
        if (refreshToken && error.config && !(error.config as { _retry?: boolean })._retry) {
          (error.config as { _retry?: boolean })._retry = true;
          try {
            const res = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken });
            sessionStorage.setItem('accessToken', res.data.accessToken);
            if (error.config.headers) {
              error.config.headers.Authorization = `Bearer ${res.data.accessToken}`;
            }
            return apiClient(error.config);
          } catch {
            sessionStorage.clear();
            window.location.href = '/login';
          }
        } else {
          sessionStorage.clear();
          window.location.href = '/login';
        }
        break;
      }
      case 403:
        toast.error('You do not have permission for this action.');
        break;
      case 404:
        // Let calling code handle 404 specifically
        break;
      case 409:
        toast.error(data?.message || 'Conflict: this record was updated by someone else.');
        break;
      case 422:
        // Validation errors — let calling code handle
        break;
      case 429:
        toast.error('Too many requests. Please wait and try again.');
        break;
      default:
        if (status && status >= 500) {
          toast.error('Something went wrong on the server. Please try again.');
        } else if (!error.response) {
          toast.error('Network error. Please check your connection.');
        }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
