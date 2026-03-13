import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', date: '', time: '', type: 'Meeting', customer: '' });

  const loadEvents = async () => {
    try {
      const [eventsData, customersData] = await Promise.all([
        api.getEvents(),
        api.getCustomers()
      ]);
      setEvents(eventsData || []);
      setCustomers(customersData || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadEvents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addEvent(formData);
      setIsModalOpen(false);
      setFormData({ title: '', date: '', time: '', type: 'Meeting', customer: '' });
      loadEvents();
    } catch (err) {
      console.error(err);
    }
  };

  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const dates = Array.from({ length: 35 }, (_, i) => i + 1);

  const getDayEvents = (dayInt) => {
    // dayInt is 1 to 31. Let's find events where date matches 'YYYY-MM-DD' ending in `-0?dayInt`
    return events.filter(ev => {
      if (!ev.date) return false;
      const d = parseInt(ev.date.split('-')[2], 10);
      return d === dayInt && ev.date.startsWith('2026-03');
    });
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Meeting': return 'bg-blue-500/20 text-blue-400 border-blue-500/20';
      case 'Call': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20';
      case 'Deadline': return 'bg-rose-500/20 text-rose-400 border-rose-500/20';
      default: return 'bg-purple-500/20 text-purple-400 border-purple-500/20';
    }
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Takvim</h1>
          <p className="text-secondary-foreground text-sm">Toplantıları ve görev teslim tarihlerini yönetin.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-secondary rounded-lg p-1 border border-white/5">
            <button className="p-1.5 text-secondary-foreground hover:text-white rounded-md hover:bg-white/5 transition-colors"><ChevronLeft size={18} /></button>
            <span className="text-white font-medium px-2">Mart 2026</span>
            <button className="p-1.5 text-secondary-foreground hover:text-white rounded-md hover:bg-white/5 transition-colors"><ChevronRight size={18} /></button>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-4 py-2 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
            <Plus size={18} />
            <span>Etkinlik Ekle</span>
          </button>
        </div>
      </div>

      <div className="glow-card flex-1 flex flex-col overflow-hidden bg-primary/20">
        <div className="grid grid-cols-7 border-b border-white/5">
          {days.map(day => (
            <div key={day} className="p-4 text-center text-sm font-semibold text-secondary-foreground uppercase tracking-wider border-r border-white/5 last:border-0">
              {day}
            </div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-7 grid-rows-5 bg-secondary/10">
          {dates.map((date, i) => (
            <div key={i} className={`p-2 border-b border-r border-white/5 hover:bg-white/[0.02] transition-colors relative min-h-[100px] ${date > 31 ? 'opacity-30' : ''}`}>
              <span className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium ${date === 15 ? 'bg-accent-purple text-white shadow-[0_0_10px_rgba(139,92,246,0.5)]' : 'text-secondary-foreground'}`}>
                {date <= 31 ? date : date - 31}
              </span>
              
              <div className="mt-2 space-y-1">
                {getDayEvents(date <= 31 && date >= 1 ? date : 0).map(ev => (
                  <div key={ev.id} className={`text-[10px] font-medium p-1 px-2 rounded border truncate ${getTypeColor(ev.type)}`}>
                    {ev.title} {ev.time ? `- ${ev.time}` : ''}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">Yeni Etkinlik Ekle</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Etkinlik Adı</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="Toplantı adı..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">İlgili Müşteri (Opsiyonel)</label>
                  <select value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="">Seçiniz...</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Tarih</label>
                  <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Saat</label>
                  <input type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Tür</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                  <option value="Meeting">Toplantı</option>
                  <option value="Call">Telefon Görüşmesi</option>
                  <option value="Deadline">Teslim Tarihi</option>
                  <option value="Other">Diğer</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 font-medium transition-colors">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">Ekle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
