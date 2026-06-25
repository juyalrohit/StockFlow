import { Check } from 'lucide-react';
import { cn } from '@/utils';

const STEPS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];

export default function OrderStatusStepper({ status }) {
  if (status === 'CANCELLED') {
    return (
      <div className="flex items-center gap-2 text-red-400 text-sm font-medium">
        <div className="w-6 h-6 rounded-full bg-red-500/15 flex items-center justify-center">
          <span className="text-xs">✕</span>
        </div>
        This order has been cancelled
      </div>
    );
  }

  const currentIndex = STEPS.indexOf(status);

  return (
    <div className="flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        const isLast = i === STEPS.length - 1;

        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all',
                done && 'bg-primary-600 border-primary-600 text-white',
                active && 'border-primary-500 text-primary-400 bg-primary-500/10',
                !done && !active && 'border-slate-700 text-slate-600',
              )}>
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span className={cn(
                'text-xs font-medium whitespace-nowrap',
                active ? 'text-primary-400' : done ? 'text-slate-400' : 'text-slate-600',
              )}>
                {step.charAt(0) + step.slice(1).toLowerCase()}
              </span>
            </div>
            {!isLast && (
              <div className={cn('flex-1 h-0.5 mb-5 mx-1', i < currentIndex ? 'bg-primary-600' : 'bg-slate-800')} />
            )}
          </div>
        );
      })}
    </div>
  );
}
