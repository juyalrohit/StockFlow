'use client';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Skeleton } from '@/components/ui/Skeleton';

const MOCK_DATA = [
  { name: 'Electronics', value: 35 },
  { name: 'Clothing', value: 25 },
  { name: 'Food', value: 18 },
  { name: 'Home', value: 14 },
  { name: 'Other', value: 8 },
];

const COLORS = ['#6270f5', '#22d3ee', '#a78bfa', '#34d399', '#fb923c'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="text-slate-200 font-semibold">{payload[0].name}</p>
      <p className="text-slate-400">{payload[0].value}%</p>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center mt-2">
    {payload.map((entry, i) => (
      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-400">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
        {entry.value}
      </div>
    ))}
  </div>
);

export default function CategoryChart({ data, isLoading }) {
  const chartData = data?.length ? data : MOCK_DATA;

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h3 className="section-title">Category Distribution</h3>
        <p className="text-muted">By product count</p>
      </div>
      {isLoading ? (
        <Skeleton className="h-44 w-full rounded-lg" />
      ) : (
        <ResponsiveContainer width="100%" height={176}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
