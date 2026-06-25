import { cn } from '@/utils';

export default function Textarea({ label, error, hint, className, wrapperClassName, ...props }) {
  return (
    <div className={cn('space-y-1.5', wrapperClassName)}>
      {label && <label className="label">{label}</label>}
      <textarea
        rows={4}
        className={cn(
          'input-field resize-none',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
