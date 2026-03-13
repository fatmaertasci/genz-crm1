import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, User, Calendar as CalendarIcon, DollarSign, X, TrendingUp } from 'lucide-react';

const COLUMNS = [
  { id: 'Lead', title: 'Aday', color: 'border-blue-500/30 bg-blue-500/5', dot: 'bg-blue-400' },
  { id: 'Negotiation', title: 'Görüşme', color: 'border-orange-500/30 bg-orange-500/5', dot: 'bg-orange-400' },
  { id: 'Active', title: 'Aktif', color: 'border-purple-500/30 bg-purple-500/5', dot: 'bg-purple-400' },
  { id: 'Completed', title: 'Tamamlandı', color: 'border-emerald-500/30 bg-emerald-500/5', dot: 'bg-emerald-400' }
];

export default function Deals() {
  const [deals, setDeals] = useState([]);
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draggedDeal, setDraggedDeal] = useState(null);
  const [formData, setFormData] = useState({ name: '', customer: '', service: '', value: '', status: 'Lead', startDate: '', endDate: '' });

  const loadDeals = async () => {
    try {
      const [dealsData, servicesData] = await Promise.all([
        api.getDeals(),
        api.getServices()
      ]);
      setDeals(dealsData || []);
      setServices(servicesData || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadDeals(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addDeal({ ...formData, value: Number(formData.value) });
      setIsModalOpen(false);
      setFormData({ name: '', customer: '', service: '', value: '', status: 'Lead', startDate: '', endDate: '' });
      loadDeals();
    } catch (err) {
      console.error(err);
    }
  };

  const moveDeal = async (deal, newStatus) => {
    if (deal.status === newStatus) return;
    try {
      await api.updateDeal(deal.id, { ...deal, status: newStatus });
      loadDeals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDragStart = (e, deal) => {
    setDraggedDeal(deal);
    e.dataTransfer.setData('text/plain', deal.id.toString());
    e.target.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
    setDraggedDeal(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-white/5');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-white/5');
  };

  const handleDrop = (e, statusId) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-white/5');
    if (draggedDeal && draggedDeal.status !== statusId) {
      moveDeal(draggedDeal, statusId);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col pb-4">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Fırsat Akışı</h1>
          <p className="text-secondary-foreground text-sm">Satış fırsatlarını adaydan kapanışa kadar takip edin.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center space-x-2">
          <Plus size={18} />
          <span>Yeni Fırsat</span>
        </button>
      </div>

      <div className="flex-1 flex space-x-6 min-h-[500px] overflow-x-auto pb-4">
        {COLUMNS.map(col => {
          const colDeals = deals.filter(d => d.status === col.id);
          const totalValue = colDeals.reduce((sum, d) => sum + (d.value || 0), 0);
          
          return (
            <div key={col.id} className="w-80 shrink-0 flex flex-col bg-secondary/30 rounded-2xl border border-white/5 overflow-hidden">
              <div className={`p-4 border-b ${col.color} border-x-0 border-t-0 flex flex-col bg-primary/40 backdrop-blur-sm sticky top-0 z-10`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${col.dot} shadow-[0_0_8px_currentColor]`}></span>
                    <h3 className="font-semibold text-white uppercase tracking-wider text-sm">{col.title}</h3>
                  </div>
                  <span className="bg-secondary px-2 py-0.5 rounded-full text-xs font-medium text-secondary-foreground border border-white/5">
                    {colDeals.length}
                  </span>
                </div>
                <div className="text-xl font-bold text-white flex items-center">
                  <DollarSign size={16} className="text-secondary-foreground mr-1" />
                  {totalValue.toLocaleString()}
                </div>
              </div>
              
              <div 
                className="flex-1 p-4 space-y-4 overflow-y-auto transition-colors"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, col.id)}
              >
                {colDeals.map(deal => (
                  <div 
                    key={deal.id} 
                    draggable
                    onDragStart={(e) => handleDragStart(e, deal)}
                    onDragEnd={handleDragEnd}
                    className="glow-card p-4 bg-primary group cursor-grab active:cursor-grabbing hover:-translate-y-1 transition-transform border border-white/5 hover:border-accent-purple/30"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-white font-medium mb-1 truncate pr-2">{deal.name}</h4>
                        <div className="flex items-center text-xs text-secondary-foreground">
                          <User size={12} className="mr-1" />
                          <span className="truncate">{deal.customer || 'Müşteri yok'}</span>
                        </div>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <select 
                          className="bg-secondary text-xs text-white rounded border border-white/10 px-1 py-0.5 outline-none cursor-pointer"
                          value={deal.status}
                          onChange={(e) => moveDeal(deal, e.target.value)}
                        >
                          {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="font-bold text-emerald-400 flex items-center">
                        <DollarSign size={14} />
                        {(deal.value || 0).toLocaleString()}
                      </div>
                      <div className="flex items-center text-xs text-secondary-foreground">
                        <CalendarIcon size={12} className="mr-1" />
                        <span>{deal.endDate || 'Tarih Yok'}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {colDeals.length === 0 && (
                  <div className="border border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                    <p className="text-sm text-secondary-foreground">Boş Akış Aşaması</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">Yeni Fırsat Oluştur</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Fırsat Adı</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="örn. Web Sitesi Yenileme" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Müşteri / Şirket</label>
                  <input required type="text" value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="Acme A.Ş." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">İlgili Hizmet</label>
                  <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="">Seçiniz...</option>
                    {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Müşteri / Şirket</label>
                  <input required type="text" value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="Acme A.Ş." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Fırsat Değeri ($)</label>
                  <input required type="number" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="5000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Başlangıç Tarihi</label>
                  <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Beklenen Kapanış Tarihi</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Durum</label>
                <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                  <option value="Lead">Aday</option>
                  <option value="Negotiation">Görüşme</option>
                  <option value="Active">Aktif</option>
                  <option value="Completed">Tamamlandı</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 font-medium transition-colors">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">Fırsat Oluştur</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
