'use client';

import { Task } from '@/types';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';
import { Pencil, Trash2, CheckCircle, Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import CountdownTimer from './CountdownTimer';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface TaskCardProps {
    task: Task;
    onDelete: (id: number) => void;
    onStatusChange: (id: number, status: string) => void;
}

import styles from '@/styles/components/taskCard.module.css';

// ... (imports)

export default function TaskCard({ task, onDelete, onStatusChange }: TaskCardProps) {
    const router = useRouter();

    const handleStatusToggle = () => {
        const newStatus = task.status === 'Completed' ? 'Todo' : 'Completed';
        onStatusChange(task.id, newStatus);
    };

    return (
        <div
            className={styles.card}
            onClick={() => router.push(`/tasks/${task.id}`)}
        >
            <div className="flex justify-between items-start mb-4 z-10 relative">
                <Badge
                    intent={task.priority as any}
                    className="rounded-full px-3 py-0.5 text-xs font-medium uppercase tracking-wide"
                >
                    {task.priority}
                </Badge>

                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <button
                        onClick={(e) => { e.stopPropagation(); router.push(`/tasks/${task.id}`); }}
                        className="p-1.5 text-[var(--text-secondary)] hover:text-white hover:bg-white/10 rounded-md transition-colors"
                        title="Edit"
                    >
                        <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                        className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 rounded-md transition-colors"
                        title="Delete"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            <div className="flex-1 mb-4 z-10 relative">
                <h3 className={cn(styles.cardTitle, task.status === 'Completed' && 'line-through opacity-50')}>
                    {task.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm line-clamp-2 leading-relaxed">
                    {task.description || 'No description provided.'}
                </p>
            </div>

            <div className={styles.badgeContainer}>
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                        <span className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md">
                            <Calendar className="w-3 h-3" />
                            {task.deadline ? format(new Date(task.deadline), 'MMM d') : 'No Date'}
                        </span>
                        {task.status === 'Completed' ? (
                            <span className="text-[var(--success)] flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> Done
                            </span>
                        ) : (
                            <span className="text-[var(--primary-light)]">
                                {task.status}
                            </span>
                        )}
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => { e.stopPropagation(); handleStatusToggle(); }}
                        className={cn(
                            "h-8 w-8 p-0 rounded-full border border-[var(--border-subtle)] hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-white transition-all",
                            task.status === 'Completed' && "bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/20"
                        )}
                    >
                        <CheckCircle className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
