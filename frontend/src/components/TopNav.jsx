import { Bell, Search, Check } from 'lucide-react';
import { useState } from 'react';

export default function TopNav() {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    { id: 1, title: 'Yeni Müşteri Eklendi', time: '5 dk önce', read: false },
    { id: 2, title: 'Toplantı Hatırlatması', time: '1 saat önce', read: false },
    { id: 3, title: 'Fatura Ödendi', time: '2 saat önce', read: true },
  ];

  return (
    <div className="h-16 px-8 flex items-center justify-between bg-primary/80 border-b border-white/5 backdrop-blur-md sticky top-0 z-10 shrink-0">
      <div className="flex-1 flex items-center">
        <div className="relative w-96 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground" />
          <input 
            type="text" 
            placeholder="Müşterileri, fırsatları, görevleri ara..." 
            className="w-full bg-secondary border border-white/5 rounded-full py-1.5 pl-10 pr-4 text-sm text-white placeholder:text-secondary-foreground focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all shadow-inner"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                alert(`"${e.target.value}" için arama sonuçları yakında eklenecek!`);
                e.target.value = '';
              }
            }}
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-secondary-foreground hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-purple rounded-full shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-primary border border-white/5 rounded-2xl shadow-2xl z-50 overflow-hidden">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-secondary/50">
                <h3 className="font-semibold text-white">Bildirimler</h3>
                <button className="text-xs text-accent-purple hover:text-white transition-colors">Tümünü okundu işaretle</button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map(notif => (
                  <div key={notif.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-3">
                    <div className="mt-1">
                      <div className={`w-2 h-2 rounded-full ${notif.read ? 'bg-transparent' : 'bg-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.8)]'}`}></div>
                    </div>
                    <div>
                      <p className={`text-sm ${notif.read ? 'text-secondary-foreground' : 'text-white'}`}>{notif.title}</p>
                      <p className="text-xs text-secondary-foreground mt-1">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t border-white/5 bg-secondary/50">
                <button className="text-xs text-secondary-foreground hover:text-white transition-colors">Tüm Bildirimleri Gör</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
