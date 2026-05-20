import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/expenses', label: 'Expenses', icon: '💳' },
  { to: '/analytics', label: 'Analytics', icon: '📈' },
  { to: '/budget', label: 'Budget', icon: '🎯' },
  { to: '/insights', label: 'Insights', icon: '💡' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

const Sidebar = ({ mobileOpen, onClose }) => {
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
      isActive
        ? 'bg-emerald-500/20 text-emerald-400'
        : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
    }`;

  const content = (
    <>
      <div className="mb-8 flex items-center gap-2 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-lg font-bold text-white">
          S
        </span>
        <div>
          <h1 className="text-lg font-bold text-emerald-400">SpendWise</h1>
          <p className="text-xs text-zinc-500">Smart expense tracker</p>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={navClass}
            onClick={onClose}
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-zinc-900/50 p-4 lg:flex">
        {content}
      </aside>

      {/* Mobile drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-white/10 bg-zinc-900 p-4 transition-transform duration-300 safe-bottom lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {content}
      </aside>
    </>
  );
};

export default Sidebar;
