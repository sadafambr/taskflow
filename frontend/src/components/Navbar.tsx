'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Button from './ui/Button';
import { LogOut, LayoutDashboard, CheckSquare, Layout } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import styles from '@/styles/components/navbar.module.css';

export default function Navbar() {
    const { isAuthenticated, logout, user } = useAuthStore();
    const router = useRouter();
    const pathname = usePathname();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <nav className={styles.navbar}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/dashboard" className="flex items-center group no-underline">
                        <div className={styles.logo}>
                            <Layout className={styles.logoIcon} size={24} />
                            TaskFlow
                        </div>
                    </Link>

                    <div className="flex items-center gap-6">
                        {isAuthenticated ? (
                            <>
                                <div className="hidden md:flex items-center gap-1">
                                    <Link
                                        href="/dashboard"
                                        className={cn(styles.navLink, pathname === '/dashboard' && styles.navLinkActive)}
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/tasks"
                                        className={cn(styles.navLink, pathname === '/tasks' && styles.navLinkActive)}
                                    >
                                        My Tasks
                                    </Link>
                                </div>
                                <div className="flex items-center gap-4 pl-6 border-l border-[var(--border-subtle)]">
                                    <span className="text-[var(--text-secondary)] text-sm hidden md:block">
                                        Hi, <span className="text-[var(--text-primary)] font-medium">{user?.username}</span>
                                    </span>
                                    <Button
                                        variant="ghost"
                                        onClick={handleLogout}
                                        className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                                    >
                                        <LogOut size={18} />
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/login"
                                    className={cn(styles.navLink, pathname === '/login' && styles.navLinkActive)}
                                >
                                    Login
                                </Link>
                                <Link href="/signup">
                                    <Button size="sm" variant="primary" className="shadow-[0_0_15px_var(--primary-glow)]">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
