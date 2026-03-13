import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', status: 'Active', activeServices: '' });

  const loadCustomers = async () => {
    try {
      const [customersData, servicesData] = await Promise.all([
        api.getCustomers(),
        api.getServices()
      ]);
      setCustomers(customersData || []);
      setServices(servicesData || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadCustomers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addCustomer(formData);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', phone: '', status: 'Active', activeServices: '' });
      loadCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Bu müşteriyi silmek istediğinize emin misiniz?')) {
      await api.deleteCustomer(id);
      loadCustomers();
    }
  };

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 h-full flex flex-col pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Müşteriler</h1>
          <p className="text-secondary-foreground text-sm">Müşteri tabanınızı ve detaylarını yönetin.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center space-x-2">
          <Plus size={18} />
          <span>Müşteri Ekle</span>
        </button>
      </div>

      <div className="glow-card flex-1 flex flex-col min-h-[500px]">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground" />
            <input 
              type="text" 
              placeholder="Müşterilerde ara..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-secondary border border-white/5 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder:text-secondary-foreground focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all font-medium shadow-inner"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto rounded-b-2xl">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-primary/90 backdrop-blur-md z-10 text-xs uppercase text-secondary-foreground font-semibold tracking-wider">
              <tr>
                <th className="px-6 py-4 border-b border-white/5">Müşteri</th>
                <th className="px-6 py-4 border-b border-white/5">İletişim</th>
                <th className="px-6 py-4 border-b border-white/5">Durum</th>
                <th className="px-6 py-4 border-b border-white/5">Katılım</th>
                <th className="px-6 py-4 border-b border-white/5 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 shadow-[inset_0_0_10px_rgba(139,92,246,0.2)] flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/20">
                        {c.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-white">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">{c.email}</span>
                      <span className="text-xs text-secondary-foreground mt-0.5">{c.phone || 'Telefon yok'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${c.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : 'bg-secondary text-secondary-foreground border-white/10'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-secondary-foreground font-medium">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-secondary-foreground hover:text-indigo-400 rounded-lg hover:bg-indigo-500/10 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="p-2 text-secondary-foreground hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center text-secondary-foreground">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <Search size={24} className="text-white/20" />
                      </div>
                      <p className="text-lg font-medium text-white mb-1">Müşteri bulunamadı</p>
                      <p className="text-sm">Başlamak için yeni bir müşteri eklemeyi deneyin.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">Yeni Müşteri Ekle</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Ad Soyad</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">E-posta Adresi</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Telefon Numarası</label>
                <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">İlgili Hizmet / Paket</label>
                <select value={formData.activeServices} onChange={e => setFormData({...formData, activeServices: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all appearance-none cursor-pointer">
                  <option value="">Seçiniz... (Opsiyonel)</option>
                  {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div className="pt-5 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 transition-colors font-medium">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">Müşteriyi Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
