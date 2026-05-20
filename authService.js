const GlassCard = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`glass-card p-4 sm:p-6 transition-all duration-200 hover:border-emerald-500/20 ${onClick ? 'cursor-pointer hover:scale-[1.01]' : ''} ${className}`}
  >
    {children}
  </div>
);

export default GlassCard;
