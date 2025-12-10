import React, { useState } from 'react';
import { 
  Home, Activity, Heart, Brain, ShoppingBag, 
  Settings, Menu, X, Building2, LogOut, ShieldCheck
} from 'lucide-react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: User;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  onSwitchRole: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, currentUser, currentView, onNavigate, onLogout, onSwitchRole 
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const employeeLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'fitness', label: 'Fitness', icon: Activity },
    { id: 'nutrition', label: 'Nutrition', icon: Heart },
    { id: 'mental', label: 'Mental Peace', icon: Brain },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
  ];

  const hrLinks = [
    { id: 'hr-dashboard', label: 'Overview', icon: Building2 },
    { id: 'hr-reports', label: 'ROI Reports', icon: ShieldCheck },
  ];

  const links = currentUser.role === UserRole.HR_ADMIN ? hrLinks : employeeLinks;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-white z-40 border-b border-slate-200 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl text-teal-700">
          <Activity className="text-teal-600" /> Complete U
        </div>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-100 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-lg flex items-center justify-center">
            <span className="font-bold text-white text-lg">C</span>
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Complete U</h1>
            <p className="text-xs text-slate-400">Integrated Wellbeing</p>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
            {currentUser.role === UserRole.HR_ADMIN ? 'HR Admin Portal' : 'Employee Portal'}
          </div>
          
          {links.map(link => {
            const Icon = link.icon;
            const isActive = currentView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-teal-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3 mb-4">
            <img src={currentUser.avatarUrl} alt="User" className="w-10 h-10 rounded-full border-2 border-slate-700" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
            </div>
          </div>
          
          <button 
            onClick={onSwitchRole}
            className="w-full mb-2 flex items-center justify-center gap-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded border border-slate-700"
          >
             Switch to {currentUser.role === UserRole.HR_ADMIN ? 'Employee' : 'HR Admin'}
          </button>

          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-2 text-sm text-red-400 hover:text-red-300 px-2 py-1"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:mt-0 mt-16 p-4 md:p-8 overflow-y-auto h-screen">
        {children}
      </main>
      
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;