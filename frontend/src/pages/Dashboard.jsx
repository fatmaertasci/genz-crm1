import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Users, Briefcase, CheckCircle, Clock, DollarSign, AlertCircle } from 'lucide-react';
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [c, t, d, p] = await Promise.all([
          api.getCustomers(), api.getTasks(), api.getDeals(), api.getPayments()
        ]);
        
        setStats({
          customers: c.length,
          deals: d.filter(x => x.status === 'Active').length,
          completedJobs: t.filter(x => x.status === 'Completed').length,
          pendingJobs: t.filter(x => x.status !== 'Completed').length,
          totalPayments: p.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0),
          paymentsDue: p.filter(x => x.status === 'Pending').length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const StatCard = ({ title, value, icon: Icon, color, iconColor }) => (
    <div className="glow-card p-6 flex flex-col justify-between min-w-[200px]">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={24} className={iconColor} />
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white">{value}</h3>
        <p className="text-sm text-secondary-foreground font-medium mt-1">{title}</p>
      </div>
    </div>
  );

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
        <StatCard title="Toplam Müşteri" value={stats.customers} icon={Users} color="bg-blue-500/10 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]" iconColor="text-blue-500" />
        <StatCard title="Aktif Fırsatlar" value={stats.deals} icon={Briefcase} color="bg-purple-500/10 shadow-[inset_0_0_20px_rgba(168,85,247,0.1)]" iconColor="text-purple-500" />
        <StatCard title="Tamamlanan İşler" value={stats.completedJobs} icon={CheckCircle} color="bg-emerald-500/10 shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]" iconColor="text-emerald-500" />
        <StatCard title="Bekleyen İşler" value={stats.pendingJobs} icon={Clock} color="bg-orange-500/10 shadow-[inset_0_0_20px_rgba(249,115,22,0.1)]" iconColor="text-orange-500" />
        <StatCard title="Toplam Ödemeler" value={`$${stats.totalPayments.toLocaleString()}`} icon={DollarSign} color="bg-cyan-500/10 shadow-[inset_0_0_20px_rgba(6,182,212,0.1)]" iconColor="text-cyan-500" />
        <StatCard title="Geciken Ödemeler" value={stats.paymentsDue} icon={AlertCircle} color="bg-rose-500/10 shadow-[inset_0_0_20px_rgba(244,63,94,0.1)]" iconColor="text-rose-500" />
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
    </div>
  );
}
