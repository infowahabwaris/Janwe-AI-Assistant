'use client'

import { 
  MessageSquare, 
  LayoutDashboard, 
  Search, 
  Settings, 
  ChevronRight,
  LogOut,
  Sparkles
} from 'lucide-react'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
    { id: 'tasks', label: 'Automation', icon: LayoutDashboard },
    { id: 'seo', label: 'SEO Tool', icon: Search },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="w-72 h-full glass-sidebar flex flex-col p-6 z-10">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Sparkles className="text-white" size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg leading-tight">JANWE</h2>
          <p className="text-[10px] text-cyan-400 font-medium tracking-[0.2em] uppercase">Operating System</p>
        </div>
      </div>

      {/* Main Menu */}
      <nav className="flex-1 space-y-2">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-4 px-2">Workspace</p>
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full nav-item ${activeTab === item.id ? 'nav-item-active' : ''}`}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
              {activeTab === item.id && (
                <ChevronRight size={14} className="ml-auto text-cyan-400" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Profile / Bottom Action */}
      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold">User Admin</h4>
            <p className="text-[10px] text-gray-500">Professional Plan</p>
          </div>
          <LogOut size={16} className="text-gray-500 group-hover:text-red-400 transition-colors" />
        </div>
      </div>
    </aside>
  )
}
