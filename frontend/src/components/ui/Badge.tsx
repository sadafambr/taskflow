import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'outline';
    intent?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

const Badge = ({ className, variant = 'default', intent = 'primary', ...props }: BadgeProps) => {
    const intents = {
        primary: 'bg-[var(--primary)]/10 text-[var(--primary-light)] border-[var(--primary)]/20',
        success: 'bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/20',
        warning: 'bg-[var(--warning)]/10 text-[var(--warning)] border-[var(--warning)]/20',
        danger: 'bg-[var(--danger)]/10 text-[var(--danger)] border-[var(--danger)]/20',
        info: 'bg-[var(--info)]/10 text-[var(--info)] border-[var(--info)]/20',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-bold ring-1 ring-inset tracking-wider whitespace-nowrap var(--radius-full)',
                intents[intent],
                className
            )}
            {...props}
        />
    );
};

export default Badge;
