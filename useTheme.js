import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import GlassCard from '../ui/GlassCard';
import { formatCurrency } from '../../utils/formatCurrency';

const WeeklyLineChart = ({ data }) => {
  if (!data?.length) {
    return (
      <GlassCard>
        <h3 className="mb-4 text-sm font-semibold text-zinc-300">Weekly Trend</h3>
        <p className="py-8 text-center text-sm text-zinc-500">No data yet</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <h3 className="mb-2 text-sm font-semibold text-zinc-300 sm:text-base">
        Last 7 Days
      </h3>
      <div className="h-56 w-full sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="day" tick={{ fill: '#a1a1aa', fontSize: 11 }} />
            <YAxis tick={{ fill: '#a1a1aa', fontSize: 11 }} />
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={{ fill: '#38bdf8', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default WeeklyLineChart;
