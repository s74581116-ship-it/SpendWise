import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import GlassCard from '../ui/GlassCard';
import { formatCurrency } from '../../utils/formatCurrency';

const MonthlyBarChart = ({ data }) => {
  if (!data?.length) {
    return (
      <GlassCard>
        <h3 className="mb-4 text-sm font-semibold text-zinc-300">Monthly Trend</h3>
        <p className="py-8 text-center text-sm text-zinc-500">No data yet</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <h3 className="mb-2 text-sm font-semibold text-zinc-300 sm:text-base">
        Last 6 Months
      </h3>
      <div className="h-56 w-full sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="month" tick={{ fill: '#a1a1aa', fontSize: 11 }} />
            <YAxis tick={{ fill: '#a1a1aa', fontSize: 11 }} />
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Bar dataKey="total" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default MonthlyBarChart;
