'use client';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Skeleton } from '@/components/ui/Skeleton';

const MOCK_DATA = [
  { date: 'Mon', value: 1200 }, { date: 'Tue', value: 1350 },
  { date: 'Wed', value: 1100 }, { date: 'Thu', value: 1450 },
  { date: 'Fri', value: 1380 }, { date: 'Sat', value: 1600 },
  { date: 'Sun', value: 1520 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-slate-100 font-semibold">{payload[0].value?.toLocaleString()} units</p>
    </div>
  );
};

export default function StockTrendChart({ data, isLoading }) {
  const chartData = data?.length ? data : MOCK_DATA;

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="section-title">Stock Trend</h3>
        <p className="text-muted">Last 7 days</p>
      </div>
      {isLoading ? (
        <Skeleton className="h-44 w-full rounded-lg" />
      ) : (
        <ResponsiveContainer width="100%" height={176}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6270f5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6270f5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6270f5"
              strokeWidth={2}
              fill="url(#stockGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#6270f5', strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
