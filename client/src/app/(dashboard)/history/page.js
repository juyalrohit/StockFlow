import { Suspense } from 'react';
import HistoryPageContent from '@/components/history/HistoryPageContent';

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading…</div>}>
      <HistoryPageContent />
    </Suspense>
  );
}
