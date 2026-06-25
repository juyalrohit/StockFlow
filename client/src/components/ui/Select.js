import { cn } from '@/utils';
import { ChevronDown } from 'lucide-react';

export default function Select({ label, error, hint, className, wrapperClassName, children, ...props }) {
  return (
    <div className={cn('space-y-1.5', wrapperClassName)}>
      {label && <label className="label">{label}</label>}
      <div className="relative">
        <select
          className={cn(
            'input-field appearance-none pr-9',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
