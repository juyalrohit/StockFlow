import { cn } from '@/utils';

const variants = {
  default: 'bg-slate-700 text-slate-200',
  primary: 'bg-primary-500/15 text-primary-400 border border-primary-500/20',
  success: 'bg-green-500/15 text-green-400 border border-green-500/20',
  warning: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/20',
  danger: 'bg-red-500/15 text-red-400 border border-red-500/20',
  info: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
  purple: 'bg-purple-500/15 text-purple-400 border border-purple-500/20',
  orange: 'bg-orange-500/15 text-orange-400 border border-orange-500/20',
};

export default function Badge({ children, variant = 'default', className, dot = false }) {
  return (
    <span className={cn('badge', variants[variant], className)}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
