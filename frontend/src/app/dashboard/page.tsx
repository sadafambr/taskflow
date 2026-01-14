import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Card from '@/components/ui/Card';
import AISummary from '@/components/AISummary';
import TaskCard from '@/components/TaskCard'; // Note: TaskCard handles client interactions, might need a wrapper or plain display
// Actually TaskCard uses 'useRouter' so it's a client component. That's fine in a server component tree.
import { Task } from '@/types';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import Button from '@/components/ui/Button';

async function getDashboardData(token: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/tasks/`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: 'no-store', // Always fetch fresh data
        });

        if (!res.ok) {
            if (res.status === 401) return null;
            throw new Error('Failed to fetch tasks');
        }

        return res.json();
    } catch (e) {
        console.error(e);
        return null;
    }
}

import styles from '@/styles/dashboard.module.css';

// ... (imports)

export default async function DashboardPage() {
    const cookieStore = await cookies();
    // ... (rest of logic)
    const token = cookieStore.get('token')?.value;

    if (!token) {
        redirect('/login');
    }

    const tasks: Task[] | null = await getDashboardData(token);

    if (tasks === null) {
        redirect('/login');
    }

    // Calculate Stats
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Todo' || t.status === 'In Progress').length;
    const now = new Date().toISOString();
    const overdue = tasks.filter(t => t.deadline && t.deadline < now && t.status !== 'Completed').length;
    const recentTasks = tasks.slice(0, 4);

    return (
        <div className="max-w-7xl mx-auto dashboard-padding space-y-10">
            <div className={styles.dashboardHeader}>
                <h1 className="text-4xl font-bold tracking-tight text-white">Dashboard</h1>
                <Link href="/tasks">
                    <Button variant="primary" className="shadow-[0_0_20px_var(--primary-glow)]">
                        <Plus className="w-5 h-5 mr-2" /> Create Task
                    </Button>
                </Link>
            </div>

            <div className={styles.dashboardGrid}>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Total Tasks</p>
                    <p className={styles.statValue}>{total}</p>
                </div>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Completed</p>
                    <p className={styles.statValue} style={{ color: 'var(--success)' }}>{completed}</p>
                </div>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Pending</p>
                    <p className={styles.statValue} style={{ color: 'var(--info)' }}>{pending}</p>
                </div>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Overdue</p>
                    <p className={styles.statValue} style={{ color: 'var(--danger)' }}>{overdue}</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Recent Tasks</h2>
                        <Link href="/tasks" className="text-[var(--primary-light)] hover:text-white transition-colors text-sm font-medium">
                            View All
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {recentTasks.length > 0 ? (
                            recentTasks.map(task => (
                                <Link key={task.id} href={`/tasks/${task.id}`} className="block group h-full">
                                    <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-6 h-full hover:-translate-y-1 hover:border-[var(--primary-dim)] hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300">
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--primary-dim)] text-[var(--primary-light)] border border-[var(--primary-dim)] uppercase tracking-wide">
                                                {task.priority}
                                            </span>
                                            <span className="text-xs text-[var(--text-secondary)]">
                                                {task.deadline ? `Due: ${new Date(task.deadline).toLocaleDateString()}` : new Date(task.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 group-hover:text-[var(--primary-light)] transition-colors line-clamp-1">{task.title}</h3>
                                        <p className="text-[var(--text-secondary)] text-sm line-clamp-2 leading-relaxed">{task.description || 'No description'}</p>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-2 text-center py-12 bg-[var(--bg-card)] rounded-[var(--radius-md)] border border-[var(--border-subtle)] border-dashed">
                                <p className="text-[var(--text-secondary)]">No tasks found. Create one to get started!</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-8">
                    <AISummary />
                </div>
            </div>
        </div>
    );
}
