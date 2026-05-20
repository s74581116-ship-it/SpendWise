import { useState } from 'react';
import { Outlet, useLocation, NavLink } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const titles = {
  '/': 'Dashboard',
  '/expenses': 'Expenses',
  '/analytics': 'Analytics',
  '/budget': 'Budget',
  '/insights': 'Smart Insights',
  '/profile': 'Profile',
};

const bottomLinks = [
  { to: '/', icon: '📊', label: 'Home' },
  { to: '/expenses', icon: '💳', label: 'Spend' },
  { to: '/analytics', icon: '📈', label: 'Charts' },
  { to: '/budget', icon: '🎯', label: 'Budget' },
];

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const title = titles[location.pathname] || 'SpendWise';

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setMobileOpen(true)} title={title} />
        <main className="flex-1 overflow-x-hidden p-4 pb-24 sm:p-6 lg:pb-6">
          <Outlet />
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-white/10 bg-zinc-900/95 backdrop-blur-md safe-bottom lg:hidden">
        {bottomLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] sm:text-xs ${
                isActive ? 'text-emerald-400' : 'text-zinc-500'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default DashboardLayout;
