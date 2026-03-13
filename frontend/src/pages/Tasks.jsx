import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, CheckSquare, Clock, CheckCircle2, Flag, User, Calendar as CalendarIcon, X } from 'lucide-react';

const COLUMNS = [
  { id: 'To Do', title: 'Yapılacak', icon: CheckSquare, color: 'text-secondary-foreground' },
  { id: 'In Progress', title: 'Devam Ediyor', icon: Clock, color: 'text-blue-400' },
  { id: 'Completed', title: 'Tamamlandı', icon: CheckCircle2, color: 'text-emerald-400' }
];

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'Medium', status: 'To Do', dueDate: '', assignedUser: '' });

  const loadTasks = async () => {
    try {
      const data = await api.getTasks();
      setTasks(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.addTask(formData);
      setIsModalOpen(false);
      setFormData({ title: '', description: '', priority: 'Medium', status: 'To Do', dueDate: '', assignedUser: '' });
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const moveTask = async (task, newStatus) => {
    if (task.status === newStatus) return;
    try {
      await api.updateTask(task.id, { ...task, status: newStatus });
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const PriorityBadge = ({ priority }) => {
    const colors = {
      Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      Medium: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      High: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
    };
    return (
      <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded flex items-center space-x-1 border ${colors[priority] || colors.Medium}`}>
        <Flag size={10} />
        <span>{priority}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col pb-4">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Görev Panosu</h1>
          <p className="text-secondary-foreground text-sm">Ekibinizin iş akışını düzenleyin ve takip edin.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center space-x-2">
          <Plus size={18} />
          <span>Yeni Görev</span>
        </button>
      </div>

      <div className="flex-1 flex space-x-6 min-h-0 overflow-x-auto pb-4">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          const Icon = col.icon;
          
          return (
            <div key={col.id} className="w-80 shrink-0 flex flex-col bg-secondary/30 rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-4 border-b border-white/5 flex items-center justify-between bg-primary/40 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center space-x-2">
                  <Icon size={18} className={col.color} />
                  <h3 className="font-semibold text-white">{col.title}</h3>
                </div>
                <span className="bg-secondary px-2 py-0.5 rounded-full text-xs font-medium text-secondary-foreground border border-white/5">
                  {colTasks.length}
                </span>
              </div>
              
              <div 
                className="flex-1 p-4 space-y-4 overflow-y-auto min-h-0"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const taskId = e.dataTransfer.getData('text/plain');
                  if (taskId) {
                    const draggedTask = tasks.find(t => t.id.toString() === taskId);
                    if (draggedTask) moveTask(draggedTask, col.id);
                  }
                }}
              >
                {colTasks.map(task => (
                  <div 
                    key={task.id} 
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id.toString())}
                    className="glow-card p-4 bg-primary group cursor-grab active:cursor-grabbing hover:-translate-y-1 transition-transform border border-white/5 hover:border-accent-purple/30"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <PriorityBadge priority={task.priority} />
                      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <select 
                          className="bg-secondary text-xs text-white rounded border border-white/10 px-1 py-0.5 outline-none cursor-pointer"
                          value={task.status}
                          onChange={(e) => moveTask(task, e.target.value)}
                        >
                          {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </select>
                      </div>
                    </div>
                    
                    <h4 className="text-white font-medium mb-1 line-clamp-2">{task.title}</h4>
                    <p className="text-xs text-secondary-foreground line-clamp-2 mb-4">{task.description}</p>
                    
                    <div className="flex items-center justify-between border-t border-white/5 pt-3">
                      <div className="flex items-center space-x-2 text-xs text-secondary-foreground">
                        <CalendarIcon size={12} />
                        <span>{task.dueDate || 'Tarih yok'}</span>
                      </div>
                      {task.assignedUser && (
                        <div className="flex items-center space-x-1 bg-secondary px-2 py-1 rounded border border-white/5">
                          <User size={10} className="text-accent-purple" />
                          <span className="text-[10px] text-white font-medium">{task.assignedUser}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {colTasks.length === 0 && (
                  <div className="border border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                    <p className="text-sm text-secondary-foreground">Burada görev yok</p>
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
              <h3 className="text-xl font-bold text-white">Yeni Görev Oluştur</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Görev Başlığı</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="Açılış sayfasını güncelle..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Açıklama</label>
                <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all resize-none" placeholder="Daha fazla detay ekle..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Durum</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="To Do">Yapılacak</option>
                    <option value="In Progress">Devam Ediyor</option>
                    <option value="Completed">Tamamlandı</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Öncelik</label>
                  <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all appearance-none cursor-pointer">
                    <option value="Low">Düşük</option>
                    <option value="Medium">Orta</option>
                    <option value="High">Yüksek</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Teslim Tarihi</label>
                  <input type="date" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all [color-scheme:dark]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Atanan Kişi</label>
                  <input type="text" value={formData.assignedUser} onChange={e => setFormData({...formData, assignedUser: e.target.value})} className="w-full bg-secondary/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all" placeholder="John Doe" />
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-white/5">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-secondary-foreground hover:text-white hover:bg-white/5 font-medium transition-colors">İptal</button>
                <button type="submit" className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">Görev Oluştur</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
