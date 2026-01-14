import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Task } from '@/types';
import { ArrowLeft, Calendar, FileText, Tag, AlertTriangle, LayoutList } from 'lucide-react';
import Link from 'next/link';
import CountdownTimer from '@/components/CountdownTimer';
import type { Metadata, ResolvingMetadata } from 'next';

// Fetch task data
async function getTask(id: string, token: string | undefined) {
    console.log(`[getTask] Fetching task ${id} with token: ${token ? 'Present' : 'Missing'}`);
    if (!token) return null;
    try {
        const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/tasks/${id}`;
        console.log(`[getTask] URL: ${url}`);
        const res = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: 'no-store',
        });

        if (!res.ok) {
            console.error(`[getTask] Error ${res.status}: ${res.statusText}`);
            const text = await res.text();
            console.error(`[getTask] Response: ${text}`);
            return null;
        }
        return res.json();
    } catch (e) {
        console.error('[getTask] Exception:', e);
        return null;
    }
}

type Props = {
    params: Promise<{ id: string }>
}

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    // We can fetch title here but for now just use ID or generic
    // Ideally we fetch task to set title
    const { id } = await params;
    return {
        title: `Task Details - TaskFlow`,
    }
}

import styles from '@/styles/taskDetail.module.css';

// ... (imports)

export default async function TaskDetailPage({ params }: Props) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        redirect('/login');
    }

    const { id } = await params;
    const task: Task | null = await getTask(id, token);

    if (!task) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold text-white mb-4">Task not found</h1>
                <Link href="/tasks">
                    <Button>Back to Tasks</Button>
                </Link>
            </div>
        );
    }

    const priorityColors = {
        Urgent: 'danger',
        High: 'danger',
        Medium: 'warning',
        Low: 'success',
    } as const;

    const statusColors = {
        'Completed': 'success',
        'In Progress': 'info',
        'Todo': 'primary',
    } as const;



    return (
        <div className={styles.detailContainer}>
            <Link href="/tasks" className={styles.backLink}>
                <ArrowLeft className="w-4 h-4" /> Back to Tasks
            </Link>

            <div className={styles.detailCard}>
                <div className={styles.headerSection}>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-6">
                            <Badge intent={priorityColors[task.priority as keyof typeof priorityColors] || 'primary'} className="uppercase tracking-wide text-xs font-bold px-3 py-1 rounded-full">
                                {task.priority} Priority
                            </Badge>
                            <Badge
                                intent={statusColors[task.status as keyof typeof statusColors] || 'primary'}
                                variant="outline"
                                className="uppercase tracking-wide text-xs font-bold px-3 py-1 rounded-full border-[var(--border-subtle)]"
                            >
                                {task.status}
                            </Badge>
                        </div>
                        <h1 className={styles.taskTitle}>
                            {task.title}
                        </h1>
                    </div>

                    <div className="flex flex-col items-end gap-4 min-w-[240px]">
                        {task.deadline && (
                            <div className={styles.deadlineBox}>
                                <p className="text-[var(--text-tertiary)] text-xs uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                                    <Calendar className="w-3.5 h-3.5" /> Deadline
                                </p>
                                <p className="text-[var(--text-primary)] font-semibold text-lg mb-2">
                                    {new Date(task.deadline).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                                </p>
                                <div className="pt-3 border-t border-[var(--border-subtle)] w-full">
                                    <CountdownTimer deadline={task.deadline} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.contentGrid}>
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h3 className={styles.sectionTitle}>
                                <FileText className="w-5 h-5 text-[var(--primary)]" /> Description
                            </h3>
                            <div className={styles.descriptionBox}>
                                {task.description ? (
                                    <p className="whitespace-pre-wrap leading-relaxed text-[var(--text-secondary)]">{task.description}</p>
                                ) : (
                                    <p className="italic text-[var(--text-tertiary)]">No description provided.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className={styles.metadataBox}>
                            <h3 className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider mb-4 pb-2 border-b border-[var(--border-subtle)]">
                                Metadata
                            </h3>

                            <div className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover:border-[var(--primary-dim)] transition-colors">
                                    <Tag className="w-4 h-4 text-[var(--primary-light)]" />
                                </div>
                                <div>
                                    <p className={styles.fieldLabel}>Category</p>
                                    <p className={styles.fieldValue}>{task.category}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover:border-[var(--info)] transition-colors">
                                    <LayoutList className="w-4 h-4 text-[var(--info)]" />
                                </div>
                                <div>
                                    <p className={styles.fieldLabel}>Created</p>
                                    <p className={styles.fieldValue}>{new Date(task.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover:border-[var(--warning)] transition-colors">
                                    <AlertTriangle className="w-4 h-4 text-[var(--warning)]" />
                                </div>
                                <div>
                                    <p className={styles.fieldLabel}>Last Updated</p>
                                    <p className={styles.fieldValue}>{new Date(task.updated_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
