import { Search, Send, User, MoreVertical, Phone, Video } from 'lucide-react';

export default function Messages() {
  return (
    <div className="flex h-[calc(100vh-8rem)] bg-secondary/20 rounded-2xl border border-white/5 overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 border-r border-white/5 flex flex-col bg-primary/30">
        <div className="p-4 border-b border-white/5">
          <h2 className="text-xl font-bold text-white mb-4">Mesajlar</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground" />
            <input 
              type="text" 
              placeholder="Sohbetlerde ara..." 
              className="w-full bg-secondary border border-white/5 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-accent-purple/50 transition-all font-medium"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`p-4 flex items-center space-x-3 cursor-pointer hover:bg-white/5 transition-colors border-b border-white/5 ${i === 1 ? 'bg-white/5 border-l-2 border-l-accent-purple' : ''}`}>
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/20">
                  U{i}
                </div>
                {i < 3 && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0F172A] rounded-full"></div>}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-white font-medium text-sm truncate">Kullanıcı Hesabı {i}</h4>
                  <span className="text-xs text-secondary-foreground">12:30</span>
                </div>
                <p className="text-xs text-secondary-foreground truncate">Merhaba, fırsatın durumunu soracaktım.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-primary/10">
        {/* Chat Header */}
        <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-primary/40 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/20">
              U1
            </div>
            <div>
              <h3 className="text-white font-medium">Kullanıcı Hesabı 1</h3>
              <p className="text-xs text-emerald-400 font-medium">Çevrimiçi</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-secondary-foreground">
            <button className="p-2 hover:text-white rounded-lg hover:bg-white/5 transition-colors"><Phone size={18} /></button>
            <button className="p-2 hover:text-white rounded-lg hover:bg-white/5 transition-colors"><Video size={18} /></button>
            <button className="p-2 hover:text-white rounded-lg hover:bg-white/5 transition-colors"><MoreVertical size={18} /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-start space-x-3 max-w-2xl">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex shrink-0 items-center justify-center text-indigo-400 font-bold text-xs mt-1">U1</div>
            <div>
              <div className="bg-secondary p-3 rounded-2xl rounded-tl-sm text-sm text-white">
                Merhaba! Acme A.Ş. için yarınki teslimat planımız hala geçerli mi?
              </div>
              <span className="text-xs text-secondary-foreground mt-1 ml-1">12:30</span>
            </div>
          </div>

          <div className="flex items-start justify-end space-x-3 max-w-2xl ml-auto">
            <div className="flex flex-col items-end">
              <div className="bg-accent-purple p-3 rounded-2xl rounded-tr-sm text-sm text-white shadow-[0_4px_15px_rgba(139,92,246,0.3)]">
                Evet, her şey hazır. Son raporları birazdan göndereceğim.
              </div>
              <span className="text-xs text-secondary-foreground mt-1 mr-1">12:35</span>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/5 bg-primary/40 backdrop-blur-sm">
          <div className="relative flex items-center">
            <input 
              type="text" 
              placeholder="Mesajınızı yazın..." 
              className="w-full bg-secondary border border-white/5 rounded-full py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/50 transition-all font-medium"
            />
            <button className="absolute right-2 p-2 bg-gradient-to-r from-accent-purple to-accent-indigo text-white rounded-full hover:shadow-[0_0_10px_rgba(139,92,246,0.5)] transition-shadow">
              <Send size={16} className="-ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
