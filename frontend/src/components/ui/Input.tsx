import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={cn(
                        'flex h-11 w-full rounded-[var(--radius-md)] glass-input px-4 py-2 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] shadow-sm transition-all duration-200',
                        'focus:outline-none focus:ring-2 focus:ring-[var(--primary-dim)] focus:border-[var(--primary)]',
                        'hover:border-[var(--border-highlight)]',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        error && 'border-[var(--danger)] focus:ring-[var(--danger)]/20 focus:border-[var(--danger)]',
                        className
                    )}
                    {...props}
                />
                {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
            </div>
        );
    }
);

Input.displayName = 'Input';
export default Input;
