import { Bell, Search, Check, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function TopNav() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [allData, setAllData] = useState({ customers: [], deals: [], tasks: [] });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [c, d, t] = await Promise.all([api.getCustomers(), api.getDeals(), api.getTasks()]);
        setAllData({ customers: c || [], deals: d || [], tasks: t || [] });
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setIsSearching(true);
      const q = searchQuery.toLowerCase();
      const sc = allData.customers.filter(i => i.name?.toLowerCase().includes(q)).map(i => ({...i, searchType: 'Müşteri', path: '/customers'}));
      const sd = allData.deals.filter(i => i.title?.toLowerCase().includes(q) || i.company?.toLowerCase().includes(q)).map(i => ({...i, searchType: 'Fırsat', path: '/deals'}));
      const st = allData.tasks.filter(i => i.title?.toLowerCase().includes(q)).map(i => ({...i, searchType: 'Görev', path: '/tasks'}));
      setSearchResults([...sc, ...sd, ...st]);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, [searchQuery, allData]);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Yeni Müşteri Eklendi', time: '5 dk önce', read: false },
    { id: 2, title: 'Toplantı Hatırlatması', time: '1 saat önce', read: false },
    { id: 3, title: 'Fatura Ödendi', time: '2 saat önce', read: true },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleResultClick = (path) => {
    navigate(path);
    setSearchQuery('');
    setIsSearching(false);
  };

  return (
    <div className="h-16 px-8 flex items-center justify-between bg-primary/80 border-b border-white/5 backdrop-blur-md sticky top-0 z-50 shrink-0">
      <div className="flex-1 flex items-center">
        <div className="relative w-96 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground z-10" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Müşterileri, fırsatları, görevleri ara..." 
            className="w-full bg-secondary border border-white/5 rounded-full py-1.5 pl-10 pr-10 text-sm text-white placeholder:text-secondary-foreground focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all shadow-inner relative z-10"
          />
          {searchQuery && (
            <button onClick={() => { setSearchQuery(''); setIsSearching(false); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-foreground hover:text-white z-20">
              <X className="w-4 h-4" />
            </button>
          )}

          {isSearching && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-primary border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-96 overflow-y-auto">
              {searchResults.length > 0 ? (
                <div className="p-2 space-y-1">
                  {searchResults.map((result, idx) => (
                    <div 
                      key={`${result.searchType}-${idx}`} 
                      onClick={() => handleResultClick(result.path)}
                      className="p-3 hover:bg-white/5 rounded-xl cursor-pointer transition-colors flex flex-col"
                    >
                      <span className="text-xs font-semibold text-accent-purple mb-0.5">{result.searchType}</span>
                      <span className="text-sm text-white font-medium">{result.name || result.title}</span>
                      {result.company && <span className="text-xs text-secondary-foreground">{result.company}</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-secondary-foreground">
                  "{searchQuery}" için sonuç bulunamadı.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-secondary-foreground hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-purple rounded-full shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
            )}
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-primary border border-white/5 rounded-2xl shadow-2xl z-50 overflow-hidden">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-secondary/50">
                <h3 className="font-semibold text-white">Bildirimler</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-accent-purple hover:text-white transition-colors">Tümünü okundu işaretle</button>
                )}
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
                <button onClick={() => { setShowNotifications(false); navigate('/notifications'); }} className="text-xs text-secondary-foreground hover:text-white transition-colors w-full py-1">Tüm Bildirimleri Gör</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
