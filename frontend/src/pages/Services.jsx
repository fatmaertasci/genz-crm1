import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, Edit2, Trash2, X, Package, Tag, Clock, Check } from 'lucide-react';

export default function Services() {
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', duration: '' });
  const [editingId, setEditingId] = useState(null);

  const loadServices = async () => {
    try {
      const data = await api.getServices();
      setServices(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadServices(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    try {
      if (editingId) {
        await api.updateService(editingId, dataToSubmit);
      } else {
        await api.addService(dataToSubmit);
      }
      setIsModalOpen(false);
      setFormData({ name: '', description: '', duration: '' });
      setEditingId(null);
      loadServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (service) => {
    setFormData(service);
    setEditingId(service.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Bu hizmeti silmek istediğinize emin misiniz?')) {
      try {
        await api.deleteService(id);
        loadServices();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', description: '', duration: '' });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Hizmetler</h1>
          <p className="text-secondary-foreground text-sm">Sunulan hizmetleri, paketleri ve fiyatlandırmaları yönetin.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Yeni Hizmet Ekle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="glow-card p-6 border border-white/5 relative group transition-all hover:-translate-y-1">
            <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => handleEdit(service)} className="p-1.5 bg-secondary hover:bg-white/10 text-blue-400 rounded-lg transition-colors border border-white/5">
                <Edit2 size={16} />
              </button>
              <button onClick={() => handleDelete(service.id)} className="p-1.5 bg-secondary hover:bg-white/10 text-rose-400 rounded-lg transition-colors border border-white/5">
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center text-accent-purple mb-4 border border-white/5">
              <Package size={24} />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
            <p className="text-sm text-secondary-foreground mb-4 line-clamp-2 min-h-[40px]">{service.description}</p>
            
            <div className="flex items-center justify-end border-t border-white/5 pt-4">
              <div className="flex items-center text-sm text-secondary-foreground">
                <Clock size={14} className="mr-1.5" />
                {service.duration || 'Bilinmiyor'}
              </div>
            </div>
          </div>
        ))}
        
        {services.length === 0 && (
          <div className="col-span-full py-16 text-center border border-dashed border-white/10 rounded-2xl bg-secondary/20">
            <Package size={48} className="mx-auto text-secondary-foreground/50 mb-4" />
            <h3 className="text-lg font-medium text-white mb-1">Henüz Hizmet Eklenmemiş</h3>
            <p className="text-secondary-foreground text-sm">Firmanızın sunduğu hizmetleri buradan ekleyebilirsiniz.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">{editingId ? 'Hizmeti Düzenle' : 'Yeni Hizmet Ekle'}</h3>
              <button type="button" onClick={closeModal} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Hizmet / Paket Adı</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all placeholder:text-secondary-foreground/50" placeholder="örn. Sosyal Medya Yönetimi" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Açıklama</label>
                <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all placeholder:text-secondary-foreground/50 resize-none" placeholder="Hizmet detaylarını girin..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Süre</label>
                <input type="text" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all placeholder:text-secondary-foreground/50" placeholder="örn. Aylık, 2 Hafta" />
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 font-medium transition-colors">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all flex items-center">
                  <span className="mr-2">{editingId ? <Check size={18}/> : <Plus size={18}/>}</span>
                  {editingId ? 'Güncelle' : 'Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
