import { useState } from 'react';
import { Save, User, Building, Palette, Lock } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('company');

  const handleSave = () => {
    alert('Ayarlar başarıyla kaydedildi!');
  };

  const tabs = [
    { id: 'company', label: 'Şirket', icon: Building },
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'appearance', label: 'Görünüm', icon: Palette },
    { id: 'security', label: 'Güvenlik', icon: Lock },
  ];
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold gradient-text pb-1">Sistem Ayarları</h1>
        <p className="text-secondary-foreground text-sm">Şirket tercihlerini ve hesap detaylarını yönetin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium transition-colors ${
                  isActive 
                    ? 'bg-accent-purple/10 text-accent-purple' 
                    : 'text-secondary-foreground hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-3 space-y-6">
          {activeTab === 'company' && (
            <div className="glow-card p-6">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">Şirket Detayları</h3>
              
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Şirket Adı</label>
                    <input type="text" defaultValue="GenZ Enterprises" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Varsayılan Para Birimi</label>
                    <select className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium appearance-none">
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Şirket Adresi</label>
                  <input type="text" defaultValue="123 Innovation Drive, Tech City" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Destek E-postası</label>
                  <input type="email" defaultValue="support@genz.inc" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                </div>
              </div>

              <div className="mt-8 flex justify-end pt-6 border-t border-white/5">
                <button onClick={handleSave} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
                  <Save size={18} />
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="glow-card p-6">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">Profil Ayarları</h3>
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-purple to-accent-indigo flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  JD
                </div>
                <div>
                  <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors border border-white/10 mb-2">Fotoğrafı Değiştir</button>
                  <p className="text-xs text-secondary-foreground">JPG, GIF veya PNG. Maksimum boyut 2MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Ad</label>
                  <input type="text" defaultValue="John" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Soyad</label>
                  <input type="text" defaultValue="Doe" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary-foreground mb-1.5">E-posta Adresi</label>
                <input type="email" defaultValue="john.doe@genz.inc" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
              </div>
              <div className="mt-8 flex justify-end pt-6 border-t border-white/5">
                <button onClick={handleSave} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
                  <Save size={18} />
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="glow-card p-6">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">Görünüm Ayarları</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-3">Tema</label>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="border-2 border-accent-purple bg-primary p-4 rounded-xl cursor-pointer">
                      <div className="h-20 bg-secondary rounded-lg mb-2"></div>
                      <p className="text-sm text-center text-white font-medium">Koyu (Varsayılan)</p>
                    </div>
                    <div className="border border-white/10 hover:border-white/20 bg-white p-4 rounded-xl cursor-not-allowed opacity-50">
                      <div className="h-20 bg-gray-100 rounded-lg mb-2"></div>
                      <p className="text-sm text-center text-gray-800 font-medium">Açık (Yakında)</p>
                    </div>
                    <div className="border border-white/10 hover:border-white/20 bg-gradient-to-br from-gray-900 to-black p-4 rounded-xl cursor-not-allowed opacity-50">
                      <div className="h-20 bg-gray-800 rounded-lg mb-2"></div>
                      <p className="text-sm text-center text-white font-medium">Sistem (Yakında)</p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-3">Vurgu Rengi</label>
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 rounded-full bg-purple-500 ring-2 ring-purple-500 ring-offset-2 ring-offset-primary cursor-pointer"></div>
                    <div className="w-8 h-8 rounded-full bg-blue-500 cursor-pointer hover:scale-110 transition-transform"></div>
                    <div className="w-8 h-8 rounded-full bg-emerald-500 cursor-pointer hover:scale-110 transition-transform"></div>
                    <div className="w-8 h-8 rounded-full bg-rose-500 cursor-pointer hover:scale-110 transition-transform"></div>
                  </div>
                </div>
                <div className="mt-8 flex justify-end pt-6 border-t border-white/5">
                  <button onClick={handleSave} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
                    <Save size={18} />
                    <span>Tercihleri Kaydet</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="glow-card p-6">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">Güvenlik Ayarları</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Mevcut Şifre</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Yeni Şifre</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-foreground mb-1.5">Yeni Şifre (Tekrar)</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                </div>
                <div className="pt-4 flex justify-between items-center bg-secondary/30 p-4 rounded-xl border border-white/5">
                  <div>
                    <h4 className="text-white font-medium">İki Faktörlü Doğrulama (2FA)</h4>
                    <p className="text-xs text-secondary-foreground mt-1">Hesabınızı ekstra bir güvenlik katmanıyla koruyun.</p>
                  </div>
                  <button className="px-4 py-2 border border-accent-purple/50 text-accent-purple hover:bg-accent-purple/10 rounded-lg text-sm font-medium transition-colors">Etkinleştir</button>
                </div>
                <div className="mt-8 flex justify-end pt-6 border-t border-white/5">
                  <button onClick={handleSave} className="bg-gradient-to-r from-accent-purple to-accent-indigo hover:from-indigo-500 hover:to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center space-x-2">
                    <Save size={18} />
                    <span>Şifreyi Güncelle</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
