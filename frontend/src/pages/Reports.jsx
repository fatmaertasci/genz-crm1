import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, Filter } from 'lucide-react';

const yearlyData = [
  { name: 'Oca', revenue: 4000, expenses: 2400 },
  { name: 'Şub', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Nis', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Haz', revenue: 2390, expenses: 3800 },
  { name: 'Tem', revenue: 3490, expenses: 4300 },
];

import { useState } from 'react';

export default function Reports() {
  const [filter, setFilter] = useState('Bu Yıl');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const getFilteredData = () => {
    if (filter === 'Son 3 Ay') return yearlyData.slice(-3);
    if (filter === 'Son 6 Ay') return yearlyData.slice(-6);
    return yearlyData;
  };

  const currentData = getFilteredData();

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text pb-1">Analitik ve Raporlar</h1>
          <p className="text-secondary-foreground text-sm">İşletme metriklerinizi derinlemesine inceleyin.</p>
        </div>
        <div className="flex space-x-3 items-center">
          <div className="relative">
            <button 
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="bg-secondary hover:bg-white/5 text-white px-4 py-2 rounded-xl font-medium transition-colors border border-white/5 flex items-center space-x-2"
            >
              <Filter size={18} />
              <span>{filter === 'Bu Yıl' ? 'Filtrele' : filter}</span>
            </button>
            {showFilterMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-primary border border-white/5 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <button 
                  onClick={() => { setFilter('Bu Yıl'); setShowFilterMenu(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${filter === 'Bu Yıl' ? 'text-accent-purple font-medium' : 'text-white'}`}
                >
                  Bu Yıl
                </button>
                <button 
                  onClick={() => { setFilter('Son 6 Ay'); setShowFilterMenu(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${filter === 'Son 6 Ay' ? 'text-accent-purple font-medium' : 'text-white'}`}
                >
                  Son 6 Ay
                </button>
                <button 
                  onClick={() => { setFilter('Son 3 Ay'); setShowFilterMenu(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${filter === 'Son 3 Ay' ? 'text-accent-purple font-medium' : 'text-white'}`}
                >
                  Son 3 Ay
                </button>
              </div>
            )}
          </div>
          <button className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-4 py-2 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
            <Download size={18} />
            <span>CSV İndir</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glow-card p-6 border-t-4 border-t-accent-purple">
          <h3 className="text-lg font-bold text-white mb-6">Gelir ve Giderler ({filter})</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} dx={-10} tickFormatter={v => `$${v}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}
                  itemStyle={{ fontWeight: 600 }}
                  cursor={{ fill: '#1E293B', opacity: 0.5 }}
                />
                <Bar dataKey="revenue" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Gelir" />
                <Bar dataKey="expenses" fill="#F43F5E" radius={[4, 4, 0, 0]} name="Gider" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glow-card p-6 border-t-4 border-t-indigo-500">
          <h3 className="text-lg font-bold text-white mb-6">Nakit Akışı Eğilimi ({filter})</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#94A3B8" axisLine={false} tickLine={false} dx={-10} tickFormatter={v => `$${v}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}
                  itemStyle={{ fontWeight: 600 }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
