import { Bell, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useState } from 'react';

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Yeni Müşteri Eklendi', description: 'Ayşe Yıldız sisteme yeni müşteri olarak kaydedildi.', time: '5 dk önce', type: 'info', read: false },
    { id: 2, title: 'Toplantı Hatırlatması', description: 'Tech Innovators ile projenin lansman toplantısına 1 saat kaldı.', time: '1 saat önce', type: 'alert', read: false },
    { id: 3, title: 'Fatura Ödendi', description: 'Global Logistics faturasını (INV-2026-042) başarıyla ödedi.', time: '2 saat önce', type: 'success', read: true },
    { id: 4, title: 'Sistem Güncellemesi', description: 'CRM sürüm 2.4.0 başarıyla yüklendi. Yenilikleri inceleyin.', time: '1 gün önce', type: 'info', read: true },
    { id: 5, title: 'Yeni Görev Atandı', description: 'Ahmet Yılmaz sana "Arayüz Revizyonları" görevini atadı.', time: '2 gün önce', type: 'info', read: true },
  ]);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle2 className="text-emerald-400" size={24} />;
      case 'alert': return <AlertCircle className="text-rose-400" size={24} />;
      default: return <Info className="text-blue-400" size={24} />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Tüm Bildirimler</h1>
          <p className="text-secondary-foreground text-sm">Geçmiş ve yeni tüm bildirimlerinizi buradan yönetin.</p>
        </div>
        <button 
          onClick={handleMarkAllRead}
          className="bg-secondary hover:bg-white/5 text-white px-4 py-2 rounded-xl font-medium transition-colors border border-white/5 flex items-center space-x-2"
        >
          <CheckCircle2 size={18} className="text-accent-purple" />
          <span>Tümünü Okundu İşaretle</span>
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div key={notif.id} className={`glow-card p-5 border-l-4 transition-all hover:-translate-y-1 ${notif.read ? 'border-l-white/10 opacity-75' : 'border-l-accent-purple shadow-[0_0_15px_rgba(139,92,246,0.15)] bg-primary/40'}`}>
            <div className="flex items-start gap-4">
              <div className="mt-1 bg-secondary/50 p-2 rounded-xl">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`font-semibold ${notif.read ? 'text-secondary-foreground' : 'text-white'}`}>
                    {notif.title}
                  </h3>
                  <span className="text-xs text-secondary-foreground">{notif.time}</span>
                </div>
                <p className="text-sm text-secondary-foreground leading-relaxed">
                  {notif.description}
                </p>
              </div>
              {!notif.read && (
                <div className="w-3 h-3 bg-accent-purple rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)] mt-2"></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
