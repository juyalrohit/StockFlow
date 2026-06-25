'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Skeleton } from '@/components/ui/Skeleton';

const MOCK_DATA = [
  { date: 'Mon', orders: 8 }, { date: 'Tue', orders: 12 },
  { date: 'Wed', orders: 6 }, { date: 'Thu', orders: 15 },
  { date: 'Fri', orders: 11 }, { date: 'Sat', orders: 18 },
  { date: 'Sun', orders: 9 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-slate-100 font-semibold">{payload[0].value} orders</p>
    </div>
  );
};

export default function OrdersTrendChart({ data, isLoading }) {
  const chartData = data?.length ? data : MOCK_DATA;

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="section-title">Orders Trend</h3>
        <p className="text-muted">Last 7 days</p>
      </div>
      {isLoading ? (
        <Skeleton className="h-44 w-full rounded-lg" />
      ) : (
        <ResponsiveContainer width="100%" height={176}>
          <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(98,112,245,0.08)' }} />
            <Bar dataKey="orders" fill="#6270f5" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
