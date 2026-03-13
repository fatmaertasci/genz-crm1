import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Users, Briefcase, CheckCircle, Clock, DollarSign, AlertCircle, X } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const mockChartData = [
  { name: 'Oca', revenue: 4000, customers: 24 },
  { name: 'Şub', revenue: 3000, customers: 13 },
  { name: 'Mar', revenue: 2000, customers: 58 },
  { name: 'Nis', revenue: 2780, customers: 39 },
  { name: 'May', revenue: 1890, customers: 48 },
  { name: 'Haz', revenue: 2390, customers: 38 },
  { name: 'Tem', revenue: 3490, customers: 43 },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    customers: 0, deals: 0, completedJobs: 0, pendingJobs: 0, totalPayments: 0, paymentsDue: 0
  });
  const [rawData, setRawData] = useState({ customers: [], tasks: [], deals: [], payments: [] });
  const [selectedDetail, setSelectedDetail] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [c, t, d, p] = await Promise.all([
          api.getCustomers(), api.getTasks(), api.getDeals(), api.getPayments()
        ]);
        
        setRawData({ customers: c || [], tasks: t || [], deals: d || [], payments: p || [] });

        setStats({
          customers: c.length,
          deals: d.filter(x => x.status === 'Active').length,
          completedJobs: t.filter(x => x.status === 'Completed').length,
          pendingJobs: t.filter(x => x.status !== 'Completed').length,
          totalPayments: p.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0),
          paymentsDue: p.filter(x => x.status === 'Pending' || x.status === 'Overdue').length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const StatCard = ({ title, value, icon: Icon, color, iconColor, onClick }) => (
    <div onClick={onClick} className="glow-card p-6 flex flex-col justify-between min-w-[200px] cursor-pointer hover:-translate-y-1 transition-transform group">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
          <Icon size={24} className={iconColor} />
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white">{value}</h3>
        <p className="text-sm text-secondary-foreground font-medium mt-1">{title}</p>
      </div>
    </div>
  );

  const getDetailContent = () => {
    if (!selectedDetail) return null;

    let items = [];
    let renderItem = null;

    switch (selectedDetail.type) {
      case 'customers':
        items = rawData.customers;
        renderItem = (item) => (
          <div key={item.id} className="p-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg flex justify-between items-center">
            <div>
              <div className="font-semibold text-white">{item.name}</div>
              <div className="text-xs text-secondary-foreground">{item.email}</div>
            </div>
            <div className="text-xs px-2 py-1 bg-white/5 rounded-md text-secondary-foreground">{new Date(item.createdAt).toLocaleDateString()}</div>
          </div>
        );
        break;
      case 'deals':
        items = rawData.deals.filter(x => x.status === 'Active');
        renderItem = (item) => (
          <div key={item.id} className="p-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg flex justify-between items-center">
            <div>
              <div className="font-semibold text-white">{item.name}</div>
              <div className="text-xs text-secondary-foreground">{item.customer}</div>
            </div>
            <div className="text-sm font-bold text-purple-400">${item.value?.toLocaleString()}</div>
          </div>
        );
        break;
      case 'completedJobs':
        items = rawData.tasks.filter(x => x.status === 'Completed');
        renderItem = (item) => (
          <div key={item.id} className="p-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg flex justify-between items-center">
            <div>
              <div className="font-semibold text-white line-through opacity-70">{item.title}</div>
              <div className="text-xs text-emerald-400">Tamamlandı</div>
            </div>
          </div>
        );
        break;
      case 'pendingJobs':
        items = rawData.tasks.filter(x => x.status !== 'Completed');
        renderItem = (item) => (
          <div key={item.id} className="p-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg flex justify-between items-center">
            <div>
              <div className="font-semibold text-white">{item.title}</div>
              <div className="text-xs text-orange-400">{item.status}</div>
            </div>
            <div className="text-xs text-secondary-foreground">Vade: {item.dueDate || 'Yok'}</div>
          </div>
        );
        break;
      case 'paymentsDue':
        items = rawData.payments.filter(x => x.status === 'Pending' || x.status === 'Overdue');
        renderItem = (item) => (
          <div key={item.id} className="p-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors rounded-lg flex justify-between items-center">
            <div>
              <div className="font-semibold text-white">{item.customer}</div>
              <div className={`text-xs ${item.status === 'Overdue' ? 'text-rose-400' : 'text-orange-400'}`}>{item.status === 'Overdue' ? 'Gecikmiş' : 'Bekliyor'}</div>
            </div>
            <div className="text-sm font-bold text-cyan-400">${item.amount?.toLocaleString()}</div>
          </div>
        );
        break;
      default:
        return null;
    }

    return (
      <div className="space-y-1 mt-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        {items.length > 0 ? items.map(renderItem) : (
          <div className="text-center py-8 text-secondary-foreground text-sm">Kayıt bulunamadı.</div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Panel Genel Bakış</h1>
          <p className="text-secondary-foreground text-sm">Tekrar hoş geldiniz, bilmeniz gereken her şey burada.</p>
        </div>
        <button className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transform hover:-translate-y-0.5">
          Rapor Oluştur
        </button>
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <StatCard title="Toplam Müşteri" value={stats.customers} icon={Users} color="bg-blue-500/10 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]" iconColor="text-blue-500" onClick={() => setSelectedDetail({ type: 'customers', title: 'Tüm Müşteriler' })} />
        <StatCard title="Aktif Fırsatlar" value={stats.deals} icon={Briefcase} color="bg-purple-500/10 shadow-[inset_0_0_20px_rgba(168,85,247,0.1)]" iconColor="text-purple-500" onClick={() => setSelectedDetail({ type: 'deals', title: 'Aktif Fırsatlar' })} />
        <StatCard title="Tamamlanan İşler" value={stats.completedJobs} icon={CheckCircle} color="bg-emerald-500/10 shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]" iconColor="text-emerald-500" onClick={() => setSelectedDetail({ type: 'completedJobs', title: 'Tamamlanan İşler' })} />
        <StatCard title="Bekleyen İşler" value={stats.pendingJobs} icon={Clock} color="bg-orange-500/10 shadow-[inset_0_0_20px_rgba(249,115,22,0.1)]" iconColor="text-orange-500" onClick={() => setSelectedDetail({ type: 'pendingJobs', title: 'Bekleyen İşler Detayı' })} />
        <StatCard title="Toplam Ödemeler" value={`$${stats.totalPayments.toLocaleString()}`} icon={DollarSign} color="bg-cyan-500/10 shadow-[inset_0_0_20px_rgba(6,182,212,0.1)]" iconColor="text-cyan-500" />
        <StatCard title="Geciken Ödemeler" value={stats.paymentsDue} icon={AlertCircle} color="bg-rose-500/10 shadow-[inset_0_0_20px_rgba(244,63,94,0.1)]" iconColor="text-rose-500" onClick={() => setSelectedDetail({ type: 'paymentsDue', title: 'Bekleyen/Geciken Ödemeler' })} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glow-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Gelir Büyümesi</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} dy={10} fontSize={12} />
                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} dx={-10} fontSize={12} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#F1F5F9', fontWeight: 600 }}
                  labelStyle={{ color: '#94A3B8', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glow-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Müşteri Edinimi</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorCust" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} dy={10} fontSize={12} />
                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} dx={-10} fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                  cursor={{ fill: '#1E293B', opacity: 0.5 }}
                  itemStyle={{ color: '#F1F5F9', fontWeight: 600 }}
                  labelStyle={{ color: '#94A3B8', marginBottom: '4px' }}
                />
                <Bar dataKey="customers" fill="url(#colorCust)" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedDetail && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-primary/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-purple to-accent-indigo"></div>
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">{selectedDetail.title}</h3>
              <button onClick={() => setSelectedDetail(null)} className="text-secondary-foreground hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
                <X size={20} />
              </button>
            </div>
            <div className="p-2">
              {getDetailContent()}
            </div>
            <div className="p-4 border-t border-white/5 flex justify-end">
              <button onClick={() => setSelectedDetail(null)} className="px-5 py-2 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-colors font-medium">Kapat</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
