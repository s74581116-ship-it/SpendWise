import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import GlassCard from '../ui/GlassCard';
import { CATEGORY_COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatCurrency';

const CategoryPieChart = ({ data }) => {
  const chartData = (data || []).map((d) => ({
    name: d.category,
    value: d.total,
  }));

  if (!chartData.length) {
    return (
      <GlassCard>
        <h3 className="mb-4 text-sm font-semibold text-zinc-300">By Category</h3>
        <p className="py-8 text-center text-sm text-zinc-500">No data yet</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <h3 className="mb-2 text-sm font-semibold text-zinc-300 sm:text-base">
        Spending by Category
      </h3>
      <div className="h-56 w-full sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default CategoryPieChart;
