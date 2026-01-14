import axios from 'axios';
import { LoginData, SignupData, User, Task, TaskFormData, AISummary } from '../types';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Invalid token, clear everything and redirect
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                // Remove cookie as well to be safe
                document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export const auth = {
    login: async (data: LoginData) => {
        const response = await api.post<{ access_token: string; token_type: string }>('/api/auth/login', data);
        return response.data;
    },
    signup: async (data: SignupData) => {
        const response = await api.post<{ access_token: string; token_type: string }>('/api/auth/signup', data);
        return response.data;
    },
    getMe: async () => {
        const response = await api.get<User>('/api/auth/me');
        return response.data;
    },
};

export const tasks = {
    getAll: async (filters?: { category?: string; priority?: string; status?: string; search?: string }) => {
        const params = new URLSearchParams();
        if (filters) {
            Object.entries(filters).forEach(([key, value]) => {
                if (value) params.append(key, value);
            });
        }
        const response = await api.get<Task[]>(`/api/tasks/?${params.toString()}`);
        return response.data;
    },
    getOne: async (id: number) => {
        const response = await api.get<Task>(`/api/tasks/${id}`);
        return response.data;
    },
    create: async (data: TaskFormData) => {
        const response = await api.post<Task>('/api/tasks/', data);
        return response.data;
    },
    update: async (id: number, data: Partial<TaskFormData>) => {
        const response = await api.put<Task>(`/api/tasks/${id}`, data);
        return response.data;
    },
    delete: async (id: number) => {
        await api.delete(`/api/tasks/${id}`);
    },
    updateStatus: async (id: number, status: string) => {
        const response = await api.patch(`/api/tasks/${id}/status`, null, { params: { status } });
        return response.data;
    },
};

export const ai = {
    getSummary: async () => {
        const response = await api.get<AISummary>('/api/ai/summary');
        return response.data;
    }
};

export default api;
