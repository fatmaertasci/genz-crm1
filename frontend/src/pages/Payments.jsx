import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, Search, Trash2, X, CreditCard, DollarSign, Edit2 } from 'lucide-react';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({ customer: '', service: '', amount: '', status: 'Pending', paymentDate: '', dueDate: '', method: 'Bank Transfer' });
  const [editingId, setEditingId] = useState(null);

  const loadData = async () => {
    try {
      const [paymentsData, customersData, servicesData] = await Promise.all([
        api.getPayments(),
        api.getCustomers(),
        api.getServices()
      ]);

      const todayDate = new Date();
      const todayStr = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;

      // Otomatik Gecikmiş (Overdue) kontrolü
      const updatedPayments = await Promise.all((paymentsData || []).map(async (p) => {
        if (p.status !== 'Paid' && p.dueDate) {
          if (p.dueDate < todayStr && p.status !== 'Overdue') {
            const updated = { ...p, status: 'Overdue' };
            await api.updatePayment(p.id, updated);
            return updated;
          } else if (p.dueDate >= todayStr && p.status === 'Overdue') {
            const updated = { ...p, status: 'Pending' };
            await api.updatePayment(p.id, updated);
            return updated;
          }
        }
        return p;
      }));

      setPayments(updatedPayments);
      setCustomers(customersData || []);
      setServices(servicesData || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let finalStatus = formData.status;
      if (formData.status !== 'Paid' && formData.dueDate) {
        const todayDate = new Date();
        const todayStr = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;
        
        if (formData.dueDate < todayStr) {
          finalStatus = 'Overdue';
        } else if (finalStatus === 'Overdue') {
          finalStatus = 'Pending';
        }
      }

      const payload = { ...formData, amount: Number(formData.amount), status: finalStatus };

      if (editingId) {
        await api.updatePayment(editingId, payload);
      } else {
        await api.addPayment(payload);
      }
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ customer: '', service: '', amount: '', status: 'Pending', paymentDate: '', dueDate: '', method: 'Bank Transfer' });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Bu ödeme kaydını silmek istediğinize emin misiniz?')) {
      await api.deletePayment(id);
      loadData();
    }
  };

  const handleEdit = (payment) => {
    setFormData({
      customer: payment.customer,
      service: payment.service || '',
      amount: payment.amount,
      status: payment.status,
      paymentDate: payment.paymentDate,
      dueDate: payment.dueDate,
      method: payment.method
    });
    setEditingId(payment.id);
    setIsModalOpen(true);
  };

  const filtered = payments.filter(p => p.customer.toLowerCase().includes(search.toLowerCase()));

  const StatusBadge = ({ status }) => {
    const states = {
      Paid: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]',
      Pending: 'bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.1)]',
      Overdue: 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]'
    };
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${states[status] || states.Pending}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 h-full flex flex-col pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Ödemeler</h1>
          <p className="text-secondary-foreground text-sm">Faturalandırma ve gelen geliri takip edin.</p>
        </div>
        <button onClick={() => {
          setEditingId(null);
          setFormData({ customer: '', service: '', amount: '', status: 'Pending', paymentDate: '', dueDate: '', method: 'Bank Transfer' });
          setIsModalOpen(true);
        }} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center space-x-2">
          <Plus size={18} />
          <span>Ödeme Kaydet</span>
        </button>
      </div>

      <div className="glow-card flex-1 flex flex-col min-h-[500px]">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground" />
            <input 
              type="text" 
              placeholder="Müşteriye göre ara..." 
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
                <th className="px-6 py-4 border-b border-white/5">Tutar</th>
                <th className="px-6 py-4 border-b border-white/5">Durum</th>
                <th className="px-6 py-4 border-b border-white/5">Yöntem</th>
                <th className="px-6 py-4 border-b border-white/5">Zaman Çizelgesi</th>
                <th className="px-6 py-4 border-b border-white/5 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{p.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-emerald-400 font-bold">
                      <DollarSign size={16} />
                      {p.amount?.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={p.status} /></td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <div className="flex items-center text-sm text-secondary-foreground mb-0.5">
                        <CreditCard size={14} className="mr-2" />
                        {p.method}
                      </div>
                      {p.service && <span className="text-xs text-secondary-foreground">Hizmet: {p.service}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">Tarih: {p.paymentDate || '—'}</span>
                      <span className="text-xs text-secondary-foreground mt-0.5">Vade: {p.dueDate || '—'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(p)} className="p-2 text-secondary-foreground hover:text-blue-400 rounded-lg hover:bg-blue-500/10 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-secondary-foreground hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-secondary-foreground">
                    <div className="flex flex-col items-center">
                      <p className="text-lg font-medium text-white mb-1">Ödeme bulunamadı</p>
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
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">{editingId ? 'Ödeme Güncelle' : 'Ödeme Kaydet'}</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Müşteri Seç</label>
                  <select required value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="" disabled>Müşteri Seçin...</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">İlgili Hizmet</label>
                  <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="">Seçiniz... (Opsiyonel)</option>
                    {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Tutar ($)</label>
                  <input required type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="1000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Ödeme Tarihi</label>
                  <input type="date" value={formData.paymentDate} onChange={e => setFormData({...formData, paymentDate: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Vade Tarihi</label>
                  <input type="date" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Durum</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="Paid">Ödendi</option>
                    <option value="Pending">Bekliyor</option>
                    <option value="Overdue">Gecikmiş</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Yöntem</label>
                  <select value={formData.method} onChange={e => setFormData({...formData, method: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="Bank Transfer">Banka Havalesi</option>
                    <option value="Credit Card">Kredi Kartı</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Other">Diğer</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 font-medium transition-colors">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-cyan-600 hover:to-emerald-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">
                  {editingId ? 'Güncelle' : 'Kaydı Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
