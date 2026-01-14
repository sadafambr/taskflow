'use client';

import Input from './ui/Input';
import { Search } from 'lucide-react';

interface TaskFiltersProps {
    filters: {
        search: string;
        category: string;
        priority: string;
        status: string;
    };
    onChange: (key: string, value: string) => void;
}

export default function TaskFilters({ filters, onChange }: TaskFiltersProps) {
    const categories = ['All', 'Work', 'Personal', 'Shopping', 'Health', 'Other'];
    const priorities = ['All', 'Low', 'Medium', 'High', 'Urgent'];
    const statuses = ['All', 'Todo', 'In Progress', 'Completed'];

    return (
        <div className="flex flex-col md:flex-row gap-6 mb-10 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/50 backdrop-blur-sm">
            <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                <Input
                    placeholder="Search tasks..."
                    value={filters.search}
                    onChange={(e) => onChange('search', e.target.value)}
                    className="pl-9"
                />
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
                <select
                    value={filters.category}
                    onChange={(e) => onChange('category', e.target.value)}
                    className="bg-[var(--bg-main)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm rounded-lg focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] block p-2.5 outline-none transition-all"
                >
                    {categories.map(c => <option key={c} value={c}>Category: {c}</option>)}
                </select>

                <select
                    value={filters.priority}
                    onChange={(e) => onChange('priority', e.target.value)}
                    className="bg-[var(--bg-main)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm rounded-lg focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] block p-2.5 outline-none transition-all"
                >
                    {priorities.map(p => <option key={p} value={p}>Priority: {p}</option>)}
                </select>

                <select
                    value={filters.status}
                    onChange={(e) => onChange('status', e.target.value)}
                    className="bg-[var(--bg-main)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm rounded-lg focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)] block p-2.5 outline-none transition-all"
                >
                    {statuses.map(s => <option key={s} value={s}>Status: {s}</option>)}
                </select>
            </div>
        </div>
    );
}
