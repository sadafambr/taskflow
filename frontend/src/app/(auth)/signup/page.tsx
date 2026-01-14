'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { auth } from '@/lib/api';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

import styles from '@/styles/auth.module.css';

export default function SignupPage() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { access_token } = await auth.signup(formData);

            // Set cookie and local storage
            document.cookie = `token=${access_token}; path=/; max-age=604800; SameSite=Lax`;
            localStorage.setItem('token', access_token);

            const user = await auth.getMe();
            login(access_token, user);

            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Signup failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className="text-center mb-12">
                    <h1 className={styles.authTitle}>
                        Create Account
                    </h1>
                    <p className={styles.authSubtitle}>Join TaskFlow and boost your productivity</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <Input
                        label="Username"
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        required
                        placeholder="johndoe"
                        className="bg-[var(--bg-main)] border-[var(--border-subtle)] focus:border-[var(--primary)]"
                    />

                    <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder="you@example.com"
                        className="bg-[var(--bg-main)] border-[var(--border-subtle)] focus:border-[var(--primary)]"
                    />

                    <Input
                        label="Password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        placeholder="••••••••"
                        className="bg-[var(--bg-main)] border-[var(--border-subtle)] focus:border-[var(--primary)]"
                    />

                    {error && (
                        <div className="p-3 rounded-md bg-[var(--danger)]/10 border border-[var(--danger)]/20 text-[var(--danger)] text-sm text-center">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full shadow-[0_0_20px_var(--primary-dim)] hover:shadow-[0_0_25px_var(--primary-glow)] transition-all" loading={loading} variant="primary">
                        Sign Up
                    </Button>

                    <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
                        Already have an account?{' '}
                        <Link href="/login" className="text-[var(--primary-light)] hover:text-white font-medium transition-colors">
                            Sign in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
