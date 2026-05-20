import GlassCard from './GlassCard';

const StatCard = ({ title, value, subtitle, icon, accent = 'emerald' }) => {
  const accentMap = {
    emerald: 'text-emerald-400 bg-emerald-500/10',
    sky: 'text-sky-400 bg-sky-500/10',
    amber: 'text-amber-400 bg-amber-500/10',
    rose: 'text-rose-400 bg-rose-500/10',
  };

  return (
    <GlassCard className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400 sm:text-sm">
          {title}
        </p>
        {icon && (
          <span className={`rounded-lg p-2 text-lg ${accentMap[accent]}`}>{icon}</span>
        )}
      </div>
      <p className="text-xl font-bold sm:text-2xl lg:text-3xl">{value}</p>
      {subtitle && <p className="text-xs text-zinc-500 sm:text-sm">{subtitle}</p>}
    </GlassCard>
  );
};

export default StatCard;
