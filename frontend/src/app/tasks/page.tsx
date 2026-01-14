'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { tasks as tasksApi } from '@/lib/api';
import { Task, TaskFormData } from '@/types';
import TaskCard from '@/components/TaskCard';
import TaskFilters from '@/components/TaskFilters';
import TaskForm from '@/components/TaskForm';
import Button from '@/components/ui/Button';
import { Plus, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import styles from '@/styles/tasks.module.css';

// ... (imports)

export default function TasksPage() {
    // ... (hooks)
    const router = useRouter();
    const { isAuthenticated } = useAuthStore();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        category: 'All',
        priority: 'All',
        status: 'All',
    });

    // ... (useEffect and handlers)
    useEffect(() => {
        const loadTasks = async () => {
            try {
                setLoading(true);
                const apiFilters: any = {};
                if (filters.search) apiFilters.search = filters.search;
                if (filters.category !== 'All') apiFilters.category = filters.category;
                if (filters.priority !== 'All') apiFilters.priority = filters.priority;
                if (filters.status !== 'All') apiFilters.status = filters.status;

                const data = await tasksApi.getAll(apiFilters);
                setTasks(data);
            } catch (error) {
                console.error('Failed to load tasks', error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated) {
            loadTasks();
        } else {
            loadTasks();
        }
    }, [filters, isAuthenticated]);

    const handleCreateTask = async (data: TaskFormData) => {
        try {
            await tasksApi.create(data);
            setIsFormOpen(false);
            const apiFilters: any = {};
            if (filters.search) apiFilters.search = filters.search;
            if (filters.category !== 'All') apiFilters.category = filters.category;
            if (filters.priority !== 'All') apiFilters.priority = filters.priority;
            if (filters.status !== 'All') apiFilters.status = filters.status;
            const updated = await tasksApi.getAll(apiFilters);
            setTasks(updated);
        } catch (error) {
            console.error(error);
            alert('Failed to create task');
        }
    };

    const handleDeleteTask = async (id: number) => {
        if (!confirm('Are you sure you want to delete this task?')) return;
        try {
            await tasksApi.delete(id);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (error) {
            console.error(error);
            alert('Failed to delete task');
        }
    };

    const handleStatusChange = async (id: number, status: string) => {
        try {
            await tasksApi.updateStatus(id, status);
            setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    const handleFilterChange = (key: string, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="max-w-7xl mx-auto dashboard-padding space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden p-8 md:p-12 mb-8 glass-card border-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] -mr-20 -mt-20"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">My Workspace</h1>
                        <p className="text-gray-400 text-lg">Manage and track your tasks efficiently</p>
                    </div>
                    {/* Fixed Create Button handled by CSS module if desired, but here we kept inline. User asked for createButton in css module. */}
                </div>
            </div>

            <div className="glass-card p-6 rounded-2xl">
                <TaskFilters filters={filters} onChange={handleFilterChange} />
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
                </div>
            ) : tasks.length > 0 ? (
                <div className={styles.tasksGrid}>
                    {tasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onDelete={handleDeleteTask}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <p className="text-gray-500 text-lg">No tasks found matching your filters.</p>
                    <Button variant="ghost" className="mt-4" onClick={() => setIsFormOpen(true)}>
                        Create a new task
                    </Button>
                </div>
            )}

            <button className={styles.createButton} onClick={() => setIsFormOpen(true)}>
                <div className="w-full h-full bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-white transition-colors">
                    <Plus className="w-8 h-8" />
                </div>
            </button>

            <TaskForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleCreateTask}
            />
        </div>
    );
}
