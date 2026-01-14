'use client';

import { useState, useEffect } from 'react';
import { Task, TaskFormData } from '@/types';
import Button from './ui/Button';
import Input from './ui/Input';
import { X } from 'lucide-react';

interface TaskFormProps {
    initialData?: Task;
    onSubmit: (data: TaskFormData) => Promise<void>;
    onClose: () => void;
    isOpen: boolean;
}

export default function TaskForm({ initialData, onSubmit, onClose, isOpen }: TaskFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<TaskFormData>({
        title: '',
        description: '',
        category: 'Work',
        priority: 'Medium',
        status: 'Todo',
        deadline: '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                description: initialData.description || '',
                category: initialData.category,
                priority: initialData.priority,
                status: initialData.status,
                deadline: initialData.deadline ? initialData.deadline.slice(0, 16) : '', // Format for datetime-local
            });
        } else {
            // Reset form when opening fresh
            setFormData({
                title: '',
                description: '',
                category: 'Work',
                priority: 'Medium',
                status: 'Todo',
                deadline: '',
            });
        }
    }, [initialData, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Ensure deadline is properly formatted or null if empty
            const submissionData = {
                ...formData,
                deadline: formData.deadline || undefined
            };
            await onSubmit(submissionData);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-[var(--bg-card)] rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-[var(--border-subtle)]">
                <div className="flex justify-between items-center p-6 border-b border-[var(--border-subtle)] bg-white/5">
                    <h2 className="text-xl font-bold text-[var(--text-primary)]">
                        {initialData ? 'Edit Task' : 'Create New Task'}
                    </h2>
                    <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        placeholder="What needs to be done?"
                        className="bg-[var(--bg-main)]"
                    />

                    <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Description</label>
                        <textarea
                            className="flex w-full rounded-lg bg-[var(--bg-main)] border border-[var(--border-subtle)] px-3 py-2 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] min-h-[100px] transition-all"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Add details..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Category</label>
                            <select
                                className="w-full rounded-lg bg-[var(--bg-main)] border border-[var(--border-subtle)] px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] [&>option]:bg-dark-800 transition-all"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                {['Work', 'Personal', 'Shopping', 'Health', 'Other'].map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Priority</label>
                            <select
                                className="w-full rounded-lg bg-[var(--bg-main)] border border-[var(--border-subtle)] px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] [&>option]:bg-dark-800 transition-all"
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                            >
                                {['Low', 'Medium', 'High', 'Urgent'].map(p => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Deadline"
                            type="datetime-local"
                            value={formData.deadline}
                            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                            className="bg-[var(--bg-main)]"
                        />

                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Status</label>
                            <select
                                className="w-full rounded-lg bg-[var(--bg-main)] border border-[var(--border-subtle)] px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] [&>option]:bg-dark-800 transition-all"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                {['Todo', 'In Progress', 'Completed'].map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-[var(--border-subtle)]">
                        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button type="submit" loading={loading} variant="primary">
                            {initialData ? 'Update Task' : 'Create Task'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
