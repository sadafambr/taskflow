export interface User {
    id: number;
    email: string;
    username: string;
}

export interface Task {
    id: number;
    user_id: number;
    title: string;
    description?: string;
    category: string;
    priority: string;
    status: string;
    deadline?: string;
    created_at: string;
    updated_at: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface SignupData {
    email: string;
    username: string;
    password: string;
}

export interface TaskFormData {
    title: string;
    description?: string;
    category: string;
    priority: string;
    status: string;
    deadline?: string;
}

export interface AISummary {
    summary: string;
    action_items: string[];
    insight: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    checkAuth: () => void;
}
