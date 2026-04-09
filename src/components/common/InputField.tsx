import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const InputField = ({ label, error, className, id, ...props }: InputFieldProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
    </label>
    <input
      id={id}
      className={cn(
        'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10',
        error && 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/10',
        className,
      )}
      {...props}
    />
    {error ? <p className="text-sm text-rose-600">{error}</p> : null}
  </div>
);