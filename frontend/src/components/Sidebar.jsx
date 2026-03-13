import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CheckSquare, Briefcase, CreditCard, BarChart, MessageSquare, Calendar, Settings, Bell, Package } from 'lucide-react';

const navItems = [
  { name: 'Panel', path: '/', icon: LayoutDashboard },
  { name: 'Müşteriler', path: '/customers', icon: Users },
  { name: 'Görevler', path: '/tasks', icon: CheckSquare },
  { name: 'Fırsatlar', path: '/deals', icon: Briefcase },
  { name: 'Ödemeler', path: '/payments', icon: CreditCard },
  { name: 'Raporlar', path: '/reports', icon: BarChart },
  { name: 'Takvim', path: '/calendar', icon: Calendar },
  { name: 'Hizmetler', path: '/services', icon: Package },
  { name: 'Bildirimler', path: '/notifications', icon: Bell },
  { name: 'Ayarlar', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-secondary border-r border-white/5 flex flex-col shrink-0">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-indigo flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          G
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          GenZ CRM
        </span>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-accent-purple/10 text-accent-purple font-medium shadow-[inset_2px_0_0_0_rgba(139,92,246,1)]' 
                    : 'text-secondary-foreground hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon size={20} className="stroke-[1.5]" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium shadow-[0_0_10px_rgba(99,102,241,0.3)]">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">John Doe</p>
            <p className="text-xs text-secondary-foreground truncate">Yönetici</p>
          </div>
        </div>
      </div>
    </div>
  );
}
