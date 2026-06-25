import { cn } from '@/utils';

export default function Input({
  label,
  error,
  hint,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className,
  wrapperClassName,
  ...props
}) {
  return (
    <div className={cn('space-y-1.5', wrapperClassName)}>
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <LeftIcon size={16} />
          </div>
        )}
        <input
          className={cn(
            'input-field',
            LeftIcon && 'pl-9',
            RightIcon && 'pr-9',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          {...props}
        />
        {RightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
            <RightIcon size={16} />
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
