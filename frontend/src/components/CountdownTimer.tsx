'use client';

import { useEffect, useState } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, isPast, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
    deadline: string; // ISO string
}

export default function CountdownTimer({ deadline }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState('');
    const [status, setStatus] = useState<'normal' | 'warning' | 'urgent' | 'overdue'>('normal');

    useEffect(() => {
        const updateTimer = () => {
            const date = parseISO(deadline);
            const now = new Date();

            if (isPast(date)) {
                setTimeLeft('Overdue');
                setStatus('overdue');
                return;
            }

            const days = differenceInDays(date, now);
            const hours = differenceInHours(date, now) % 24;
            const minutes = differenceInMinutes(date, now) % 60;

            if (days > 3) {
                setStatus('normal');
                setTimeLeft(`${days} days`);
            } else if (days >= 1) {
                setStatus('warning');
                setTimeLeft(`${days}d ${hours}h`);
            } else {
                setStatus('urgent');
                setTimeLeft(`${hours}h ${minutes}m`);
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 60000); // Update every minute
        return () => clearInterval(interval);
    }, [deadline]);

    const colors = {
        normal: 'text-green-400',
        warning: 'text-yellow-400',
        urgent: 'text-red-400',
        overdue: 'text-red-500 font-bold',
    };

    return (
        <div className={cn('flex items-center gap-1.5 text-sm', colors[status])}>
            <Clock className="w-4 h-4" />
            <span>{timeLeft}</span>
        </div>
    );
}
