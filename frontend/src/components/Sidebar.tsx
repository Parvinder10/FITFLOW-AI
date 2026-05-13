import React from 'react';
import { LayoutDashboard, MessageSquare, Activity, Settings, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(255,111,97,0.2)]' 
        : 'text-gray-400 hover:bg-white/5 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<{ activePage: string; onPageChange: (page: string) => void }> = ({ activePage, onPageChange }) => {
  const { user, logout } = useAuth();

  return (
    <div className="w-64 h-screen bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col p-6 fixed left-0 top-0 z-50">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <Activity className="text-white" size={24} />
        </div>
        <h1 className="text-2xl font-bold text-gradient">FitFlow AI</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <SidebarItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={activePage === 'dashboard'} 
          onClick={() => onPageChange('dashboard')} 
        />
        <SidebarItem 
          icon={<MessageSquare size={20} />} 
          label="AI Coach" 
          active={activePage === 'chat'} 
          onClick={() => onPageChange('chat')} 
        />
        <SidebarItem 
          icon={<Zap size={20} />} 
          label="Workflows" 
          active={activePage === 'workflows'} 
          onClick={() => onPageChange('workflows')} 
        />
        <SidebarItem 
          icon={<Settings size={20} />} 
          label="Settings" 
          active={activePage === 'settings'} 
          onClick={() => onPageChange('settings')} 
        />
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <span className="text-primary font-bold">{user?.name?.[0].toUpperCase()}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">{user?.name}</span>
            <span className="text-xs text-gray-500 truncate w-32">{user?.email}</span>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
